import { z } from 'zod';
import { APP_CONFIG } from '../config/app.config.js';

const { AAU_EMAIL_DOMAIN } = APP_CONFIG;

// ── Shared password rule ──────────────────────────────────────
const passwordField = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

// ── AAU Member registration ───────────────────────────────────
// Requires @aau.edu.et email. Phone and AAU ID are optional.
export const registerMemberSchema = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .toLowerCase()
    .refine(
      (email) => email.endsWith(`@${AAU_EMAIL_DOMAIN}`),
      { message: `Only @${AAU_EMAIL_DOMAIN} institutional email addresses are accepted.` }
    ),
  fullName:    z.string().min(2, 'Full name must be at least 2 characters').max(100),
  password:    passwordField,
  aauId:       z.string().min(1).max(30).optional().nullable(),
  phoneNumber: z.string().min(7, 'Phone number is too short').max(20).optional().nullable(),
});

// Keep the old name as an alias so the existing route import still resolves.
export const registerSchema = registerMemberSchema;

// ── Campus Guest registration ─────────────────────────────────
// Accepts any valid email. Phone number is required. No AAU ID.
export const registerGuestSchema = z.object({
  email:       z.string().email('Invalid email address').toLowerCase(),
  fullName:    z.string().min(2, 'Full name must be at least 2 characters').max(100),
  password:    passwordField,
  phoneNumber: z
    .string()
    .min(7, 'Phone number must be at least 7 characters')
    .max(20, 'Phone number is too long'),
});

// ── Shared schemas (unchanged) ────────────────────────────────
export const loginSchema = z.object({
  email:    z.string().email('Invalid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
});

export const resetPasswordSchema = z.object({
  token:    z.string().min(1),
  password: passwordField,
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword:     passwordField,
});
