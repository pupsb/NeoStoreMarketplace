import { z } from 'zod';
import { GameStatus, GamePlatform } from '../game.constants';

export const createGameSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be at most 100 characters')
    .trim(),
  description: z.string().max(1000).trim().optional().nullable(),
  icon: z.string().url('Icon must be a valid URL').optional().nullable(),
  banner: z.string().url('Banner must be a valid URL').optional().nullable(),
  coverImage: z.string().url('Cover image must be a valid URL').optional().nullable(),
  sortOrder: z.number().int().nonnegative().default(0),
  isFeatured: z.boolean().default(false),
  isPopular: z.boolean().default(false),
  status: z.nativeEnum(GameStatus).default(GameStatus.ACTIVE),
  supportedPlatforms: z.array(z.nativeEnum(GamePlatform)).default([]),
  metadata: z.record(z.unknown()).optional().nullable(),
});

export type CreateGameDto = z.infer<typeof createGameSchema>;
