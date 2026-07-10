import type { CategoryStatus } from '../category.constants';

export interface CategoryResponseDto {
  readonly id: string;
  readonly gameId: string;
  readonly name: string;
  readonly slug: string;
  readonly description: string | null;
  readonly icon: string | null;
  readonly banner: string | null;
  readonly sortOrder: number;
  readonly isFeatured: boolean;
  readonly status: CategoryStatus;
  readonly metadata: Record<string, unknown> | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
