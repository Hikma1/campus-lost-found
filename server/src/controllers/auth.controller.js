import argon2 from 'argon2';
import prisma from '../lib/prisma.js';
import { APP_CONFIG } from '../config/app.config.js';
import {
  generateSecureToken,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../lib/tokens.js';
import { sendVerificationEmail, sendPasswordResetEmail } from '../lib/email.js';
import { AppError } from '../middleware/error.middleware.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
};

const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie('accessToken', accessToken, {
    ...COOKIE_OPTIONS,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    ...COOKIE_OPTIONS,
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

const clearAuthCookies = (res) => {
  res.clearCookie('accessToken', COOKIE_OPTIONS);
  res.clearCookie('refreshToken', COOKIE_OPTIONS);
};

export const register = async (req, res, next) => {
  try {
    const { email, fullName, password, aauId, phoneNumber } = req.body;

    // Server-side domain enforcement — second gate after Zod schema
    const domain = email.split('@')[1];
    if (domain !== APP_CONFIG.AAU_EMAIL_DOMAIN) {
      throw new AppError(
        `Only @${APP_CONFIG.AAU_EMAIL_DOMAIN} institutional email addresses are accepted.`,
        422
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError('An account with this email already exists.', 409);

    if (aauId) {
      const aauExists = await prisma.user.findUnique({ where: { aauId } });
      if (aauExists) throw new AppError('This AAU ID is already registered.', 409);
    }

    const passwordHash = await argon2.hash(password);

    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        passwordHash,
        userType: 'university_member',
        aauId: aauId || null,
        phoneNumber: phoneNumber || null,
      },
    });

    await _sendVerificationToken(user);

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please check your email to verify your account.',
    });
  } catch (err) {
    next(err);
  }
};

export const registerGuest = async (req, res, next) => {
  try {
    const { email, fullName, password, phoneNumber } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError('An account with this email already exists.', 409);

    const passwordHash = await argon2.hash(password);

    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        passwordHash,
        userType: 'guest',
        phoneNumber,
      },
    });

    await _sendVerificationToken(user);

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please check your email to verify your account.',
    });
  } catch (err) {
    next(err);
  }
};

// ── Internal helper shared by both registration handlers ──────
async function _sendVerificationToken(user) {
  const rawToken = generateSecureToken();
  const expiresAt = new Date(Date.now() + APP_CONFIG.EMAIL_VERIFICATION_EXPIRY_MS);

  await prisma.emailVerificationToken.create({
    data: { token: rawToken, userId: user.id, expiresAt },
  });

  const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${rawToken}`;
  console.log('[Email Debug] CLIENT_URL:', process.env.CLIENT_URL);
  try {
    await sendVerificationEmail({ to: user.email, fullName: user.fullName, verificationUrl });
  } catch (emailErr) {
    console.error('[Email] Failed to send verification email:', emailErr.message);
  }
}

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;
    if (!token) throw new AppError('Verification token is required.', 400);

    const record = await prisma.emailVerificationToken.findUnique({ where: { token } });

    if (!record) throw new AppError('Invalid or expired verification link.', 400);
    if (record.usedAt) {
      return res.json({ success: true, message: 'Email already verified.' });
    }
    if (record.expiresAt < new Date()) {
      throw new AppError('Verification link has expired. Please request a new one.', 400);
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { isEmailVerified: true },
      }),
      prisma.emailVerificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
    ]);

    res.json({ success: true, message: 'Email verified successfully. You can now log in.' });
  } catch (err) {
    next(err);
  }
};

export const resendVerification = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || user.isEmailVerified) {
      return res.json({
        success: true,
        message: 'If that email is registered and unverified, we sent a new verification link.',
      });
    }

    await prisma.emailVerificationToken.deleteMany({ where: { userId: user.id } });

    const rawToken = generateSecureToken();
    const expiresAt = new Date(Date.now() + APP_CONFIG.EMAIL_VERIFICATION_EXPIRY_MS);

    await prisma.emailVerificationToken.create({
      data: { token: rawToken, userId: user.id, expiresAt },
    });

    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${rawToken}`;
    console.log('[Email Debug] CLIENT_URL:', process.env.CLIENT_URL);

    try {
      await sendVerificationEmail({ to: user.email, fullName: user.fullName, verificationUrl });
    } catch (err) {
      console.error('[Email] Resend verification failed:', err.message);
    }

    res.json({
      success: true,
      message: 'If that email is registered and unverified, we sent a new verification link.',
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new AppError('Invalid email or password.', 401);
    if (!user.isActive) throw new AppError('Your account has been deactivated.', 403);

    const passwordValid = await argon2.verify(user.passwordHash, password);
    if (!passwordValid) throw new AppError('Invalid email or password.', 401);

    if (!user.isEmailVerified) {
      throw new AppError('Please verify your email address before logging in.', 403);
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    setAuthCookies(res, accessToken, refreshToken);

    res.json({
      success: true,
      message: 'Logged in successfully.',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        userType: user.userType,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (refreshToken) {
      await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
    }
    clearAuthCookies(res);
    res.json({ success: true, message: 'Logged out successfully.' });
  } catch (err) {
    next(err);
  }
};

export const refreshTokens = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) throw new AppError('Refresh token required.', 401);

    let payload;
    try {
      payload = verifyRefreshToken(token);
    } catch {
      throw new AppError('Invalid or expired refresh token.', 401);
    }

    const stored = await prisma.refreshToken.findUnique({ where: { token } });
    if (!stored || stored.expiresAt < new Date()) {
      clearAuthCookies(res);
      throw new AppError('Session expired. Please log in again.', 401);
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, isActive: true, isEmailVerified: true },
    });

    if (!user || !user.isActive || !user.isEmailVerified) {
      throw new AppError('Account not available.', 403);
    }

    await prisma.refreshToken.delete({ where: { id: stored.id } });

    const newAccessToken = generateAccessToken(user.id);
    const newRefreshToken = generateRefreshToken(user.id);

    await prisma.refreshToken.create({
      data: {
        token: newRefreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    setAuthCookies(res, newAccessToken, newRefreshToken);
    res.json({ success: true, message: 'Tokens refreshed.' });
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (user) {
      await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });

      const rawToken = generateSecureToken();
      const expiresAt = new Date(Date.now() + APP_CONFIG.PASSWORD_RESET_EXPIRY_MS);

      await prisma.passwordResetToken.create({
        data: { token: rawToken, userId: user.id, expiresAt },
      });

      const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${rawToken}`;

      try {
        await sendPasswordResetEmail({ to: user.email, fullName: user.fullName, resetUrl });
      } catch (err) {
        console.error('[Email] Password reset email failed:', err.message);
      }
    }

    res.json({
      success: true,
      message: 'If an account with that email exists, we sent a password reset link.',
    });
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;

    const record = await prisma.passwordResetToken.findUnique({ where: { token } });
    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new AppError('Invalid or expired password reset link.', 400);
    }

    const passwordHash = await argon2.hash(password);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.refreshToken.deleteMany({ where: { userId: record.userId } }),
    ]);

    clearAuthCookies(res);
    res.json({ success: true, message: 'Password reset successfully. Please log in.' });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};
