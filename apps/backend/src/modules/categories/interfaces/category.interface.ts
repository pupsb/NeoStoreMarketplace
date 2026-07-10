import { Document, Types } from 'mongoose';
import { CategoryStatus } from '../category.constants';

export interface ICategory {
  readonly gameId: Types.ObjectId;
  readonly name: string;
  readonly slug: string;
  readonly description?: string | null;
  readonly icon?: string | null;
  readonly banner?: string | null;
  readonly sortOrder: number;
  readonly isFeatured: boolean;
  readonly status: CategoryStatus;
  readonly metadata?: Record<string, unknown> | null;
  readonly createdBy?: Types.ObjectId | null;
  readonly updatedBy?: Types.ObjectId | null;
  readonly isDeleted: boolean;
  readonly deletedAt?: Date | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type CategoryDocument = ICategory & Document;
