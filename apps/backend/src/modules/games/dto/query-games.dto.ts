import { z } from 'zod';
import { GameStatus } from '../game.constants';
import { SORTABLE_FIELDS } from '../game.constants';

export const queryGamesSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().trim().optional(),
  sort: z.enum(SORTABLE_FIELDS).default('sortOrder'),
  sortDir: z.enum(['asc', 'desc']).default('asc'),
  status: z.nativeEnum(GameStatus).optional(),
  isFeatured: z
    .string()
    .transform((v) => v === 'true')
    .pipe(z.boolean())
    .optional(),
  isPopular: z
    .string()
    .transform((v) => v === 'true')
    .pipe(z.boolean())
    .optional(),
});

export type QueryGamesDto = z.infer<typeof queryGamesSchema>;
