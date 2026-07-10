import type { GameStatus, GamePlatform } from '../game.constants';

export interface GameResponseDto {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly description: string | null;
  readonly icon: string | null;
  readonly banner: string | null;
  readonly coverImage: string | null;
  readonly sortOrder: number;
  readonly isFeatured: boolean;
  readonly isPopular: boolean;
  readonly status: GameStatus;
  readonly supportedPlatforms: GamePlatform[];
  readonly metadata: Record<string, unknown> | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
