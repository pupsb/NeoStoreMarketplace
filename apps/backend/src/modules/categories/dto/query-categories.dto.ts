import { z } from 'zod';
import { objectIdSchema } from '@common/validators/object-id.validator';
import { CategoryStatus } from '../category.constants';
import { SORTABLE_FIELDS } from '../category.constants';

export const queryCategoriesSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().trim().optional(),
  sort: z.enum(SORTABLE_FIELDS).default('sortOrder'),
  sortDir: z.enum(['asc', 'desc']).default('asc'),
  gameId: objectIdSchema.optional(),
  status: z.nativeEnum(CategoryStatus).optional(),
  isFeatured: z
    .string()
    .transform((v) => v === 'true')
    .pipe(z.boolean())
    .optional(),
});

export type QueryCategoriesDto = z.infer<typeof queryCategoriesSchema>;
