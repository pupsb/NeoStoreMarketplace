import {
  Model,
  Document,
  ClientSession,
  UpdateQuery,
  FilterQuery,
  ProjectionType,
  QueryOptions,
} from 'mongoose';
import { IBaseRepository } from './repository.interface';

export abstract class BaseRepository<T extends Document> implements IBaseRepository<T> {
  protected constructor(protected readonly model: Model<T>) {}

  async find(
    filter: FilterQuery<T> = {},
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T[]> {
    return this.model
      .find({ isDeleted: { $ne: true }, ...filter } as FilterQuery<T>, projection, options)
      .exec() as unknown as Promise<T[]>;
  }

  async findById(
    id: string,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T | null> {
    return this.model
      .findOne({ _id: id, isDeleted: { $ne: true } } as FilterQuery<T>, projection, options)
      .exec() as unknown as Promise<T | null>;
  }

  async findOne(
    filter: FilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T | null> {
    return this.model
      .findOne({ isDeleted: { $ne: true }, ...filter } as FilterQuery<T>, projection, options)
      .exec() as unknown as Promise<T | null>;
  }

  async create(doc: Partial<T>, session?: ClientSession): Promise<T> {
    const createdEntity = new this.model(doc);
    return createdEntity.save({ session }) as Promise<T>;
  }

  async update(
    id: string,
    updateDto: Partial<T>,
    userId?: string,
    session?: ClientSession,
  ): Promise<T | null> {
    const updateQuery = {
      ...(updateDto as Record<string, unknown>),
    } as UpdateQuery<T>;
    if (userId) {
      (updateQuery as Record<string, unknown>).updatedBy = userId;
    }
    return this.model
      .findOneAndUpdate({ _id: id, isDeleted: { $ne: true } } as FilterQuery<T>, updateQuery, {
        new: true,
        session,
      })
      .exec() as unknown as Promise<T | null>;
  }

  async softDelete(id: string, userId?: string, session?: ClientSession): Promise<boolean> {
    const updateQuery = {
      isDeleted: true,
      deletedAt: new Date(),
    } as UpdateQuery<T>;
    if (userId) {
      (updateQuery as Record<string, unknown>).deletedBy = userId;
    }
    const result = await this.model
      .findOneAndUpdate({ _id: id, isDeleted: { $ne: true } } as FilterQuery<T>, updateQuery, {
        session,
      })
      .exec();
    return !!result;
  }

  async delete(id: string, session?: ClientSession): Promise<boolean> {
    const result = await this.model
      .deleteOne({ _id: id } as FilterQuery<T>)
      .session(session || null)
      .exec();
    return result.deletedCount > 0;
  }
}
