import argon2 from 'argon2';
import prisma from '../lib/prisma.js';
import { AppError } from '../middleware/error.middleware.js';
import { z } from 'zod';

const updateProfileSchema = z.object({
  fullName:    z.string().min(2).max(100).optional(),
  phoneNumber: z.string().min(7).max(20).optional().nullable(),
  avatarUrl:   z.string().url().optional().nullable(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export const getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        fullName: true,
        aauId: true,
        phoneNumber: true,
        avatarUrl: true,
        isEmailVerified: true,
        createdAt: true,
        _count: {
          select: {
            items: true,
            claimsSubmitted: true,
          },
        },
      },
    });

    if (!user) throw new AppError('User not found.', 404);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const result = updateProfileSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: result.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: result.data,
      select: {
        id: true, email: true, fullName: true,
        aauId: true, phoneNumber: true, avatarUrl: true,
      },
    });

    res.json({ success: true, message: 'Profile updated.', data: updated });
  } catch (err) {
    next(err);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const result = changePasswordSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: result.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }

    const { currentPassword, newPassword } = result.data;

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const valid = await argon2.verify(user.passwordHash, currentPassword);
    if (!valid) throw new AppError('Current password is incorrect.', 400);

    const passwordHash = await argon2.hash(newPassword);
    await prisma.user.update({ where: { id: req.user.id }, data: { passwordHash } });

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (err) {
    next(err);
  }
};
