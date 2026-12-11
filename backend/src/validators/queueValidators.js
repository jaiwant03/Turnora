import { z } from 'zod';
import { objectIdSchema } from './clinicValidators.js';

export const createQueueSchema = z.object({
  clinicId: objectIdSchema,
  sessionDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'sessionDate must be in YYYY-MM-DD format')
    .optional()
});

export const joinQueueSchema = z
  .object({
    clinicId: objectIdSchema.optional(),
    sessionId: objectIdSchema.optional()
  })
  .refine((data) => Boolean(data.clinicId || data.sessionId), {
    message: 'Either clinicId or sessionId is required to join a queue.'
  });

export const queueIdParamSchema = z.object({
  id: objectIdSchema
});

export const clinicIdQueueParamSchema = z.object({
  clinicId: objectIdSchema
});
