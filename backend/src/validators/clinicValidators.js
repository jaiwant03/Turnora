import { z } from 'zod';

const objectIdRegex = /^[a-f\d]{24}$/i;

export const objectIdSchema = z.string().regex(objectIdRegex, 'Invalid identifier format');

export const createClinicSchema = z.object({
  name: z.string().trim().min(2, 'Clinic name must be at least 2 characters').max(120),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(600),
  address: z.string().trim().min(5, 'Address must be at least 5 characters').max(250),
  contactNumber: z.string().trim().min(7, 'Contact number must be at least 7 characters').max(30),
  averageServiceMinutes: z.coerce.number().int().min(1).max(180).default(10)
});

export const updateClinicSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().min(10).max(600).optional(),
    address: z.string().trim().min(5).max(250).optional(),
    contactNumber: z.string().trim().min(7).max(30).optional(),
    averageServiceMinutes: z.coerce.number().int().min(1).max(180).optional(),
    isActive: z.boolean().optional()
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update.'
  });

export const clinicIdParamSchema = z.object({
  id: objectIdSchema
});
