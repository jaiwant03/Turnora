import { z } from 'zod';
import { USER_ROLES } from '../models/User.js';

export const googleAuthSchema = z
  .object({
    credential: z.string().min(10, 'Google ID token is required').optional(),
    onboardingToken: z.string().min(10, 'Onboarding token is invalid').optional(),
    role: z.enum([USER_ROLES.PATIENT, USER_ROLES.CLINIC_OWNER]).optional(),
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).optional()
  })
  .refine((data) => Boolean(data.credential || data.onboardingToken), {
    message: 'Either a Google credential or an onboarding token is required.'
  });
