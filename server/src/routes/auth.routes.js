import { Router } from 'express';
import {
  register, registerGuest, verifyEmail, resendVerification,
  login, logout, refreshTokens,
  forgotPassword, resetPassword, getMe,
} from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  registerMemberSchema, registerGuestSchema,
  loginSchema, forgotPasswordSchema, resetPasswordSchema,
} from '../schemas/auth.schema.js';
import { z } from 'zod';

const router = Router();

// Registration — two separate endpoints, two separate schemas
router.post('/register',       validate(registerMemberSchema), register);
router.post('/register/guest', validate(registerGuestSchema),  registerGuest);

// Email verification
router.get('/verify-email', verifyEmail);
router.post('/resend-verification', validate(z.object({ email: z.string().email() })), resendVerification);

// Session
router.post('/login',   validate(loginSchema), login);
router.post('/logout',  logout);
router.post('/refresh', refreshTokens);

// Password reset
router.post('/forgot-password', validate(forgotPasswordSchema), forgotPassword);
router.post('/reset-password',  validate(resetPasswordSchema),  resetPassword);

// Current user
router.get('/me', authenticate, getMe);

export default router;
