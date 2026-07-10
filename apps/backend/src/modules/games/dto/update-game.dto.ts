import { z } from 'zod';
import { createGameSchema } from './create-game.dto';

export const updateGameSchema = createGameSchema.partial();

export type UpdateGameDto = z.infer<typeof updateGameSchema>;
