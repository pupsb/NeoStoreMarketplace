import { Document, Types } from 'mongoose';
import { GameStatus, GamePlatform } from '../game.constants';

export interface IGame {
  readonly name: string;
  readonly slug: string;
  readonly description?: string | null;
  readonly icon?: string | null;
  readonly banner?: string | null;
  readonly coverImage?: string | null;
  readonly sortOrder: number;
  readonly isFeatured: boolean;
  readonly isPopular: boolean;
  readonly status: GameStatus;
  readonly supportedPlatforms: GamePlatform[];
  readonly metadata?: Record<string, unknown> | null;
  readonly createdBy?: Types.ObjectId | null;
  readonly updatedBy?: Types.ObjectId | null;
  readonly isDeleted: boolean;
  readonly deletedAt?: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type GameDocument = IGame & Document;
