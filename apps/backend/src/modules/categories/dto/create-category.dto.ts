import { z } from 'zod';
import { objectIdSchema } from '@common/validators/object-id.validator';
import { CategoryStatus } from '../category.constants';

export const createCategorySchema = z.object({
  gameId: objectIdSchema,
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be at most 100 characters')
    .trim(),
  description: z.string().max(1000).trim().optional().nullable(),
  icon: z.string().url('Icon must be a valid URL').optional().nullable(),
  banner: z.string().url('Banner must be a valid URL').optional().nullable(),
  sortOrder: z.number().int().nonnegative().default(0),
  isFeatured: z.boolean().default(false),
  status: z.nativeEnum(CategoryStatus).default(CategoryStatus.ACTIVE),
  metadata: z.record(z.unknown()).optional().nullable(),
});

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;
