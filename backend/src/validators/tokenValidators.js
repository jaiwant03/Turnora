import { z } from 'zod';
import { TOKEN_STATUS } from '../models/QueueToken.js';
import { objectIdSchema } from './clinicValidators.js';

export const tokenIdParamSchema = z.object({
  id: objectIdSchema
});

export const updateTokenStatusSchema = z.object({
  status: z.enum([
    TOKEN_STATUS.CALLED,
    TOKEN_STATUS.SERVING,
    TOKEN_STATUS.COMPLETED,
    TOKEN_STATUS.SKIPPED,
    TOKEN_STATUS.CANCELLED
  ])
});
