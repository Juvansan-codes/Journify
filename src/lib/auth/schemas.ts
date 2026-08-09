import { z } from 'zod';

/**
 * Validation schemas shared by the auth forms.
 *
 * Kept separate from the components so the rules are stated once and the
 * inferred types flow into react-hook-form — the form values, the resolver and
 * the submit handler cannot drift apart, because they are all derived from
 * these definitions.
 */

const email = z
  .string()
  .min(1, 'Email address is required')
  .email('Enter a valid email address');

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name must be under 60 characters'),
  email,
  password: z
    .string()
    .min(8, 'Use at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one capital letter')
    .regex(/[0-9]/, 'Include at least one number'),
  isHuman: z.boolean().refine((checked) => checked, {
    message: 'Please confirm you are human',
  }),
});

export const verifySchema = z.object({
  code: z
    .string()
    .length(6, 'Enter all six digits')
    .regex(/^\d{6}$/, 'The code is six digits'),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type VerifyValues = z.infer<typeof verifySchema>;

/**
 * Password strength on a 0–4 scale, used for the meter on the register form.
 * Deliberately advisory: the hard requirements live in `registerSchema`, and
 * this only tells the user how far past the minimum they are.
 */
export function passwordStrength(password: string): number {
  if (!password) return 0;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  return Math.min(score, 4);
}

export const STRENGTH_LABELS = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'] as const;
