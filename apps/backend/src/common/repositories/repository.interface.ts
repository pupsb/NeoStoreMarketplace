import { ClientSession, FilterQuery, ProjectionType, QueryOptions } from 'mongoose';

export interface IBaseRepository<T> {
  find(
    filter?: FilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T[]>;
  findById(
    id: string,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T | null>;
  findOne(
    filter: FilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<T | null>;
  create(doc: Partial<T>, session?: ClientSession): Promise<T>;
  update(
    id: string,
    updateDto: Partial<T>,
    userId?: string,
    session?: ClientSession,
  ): Promise<T | null>;
  softDelete(id: string, userId?: string, session?: ClientSession): Promise<boolean>;
  delete(id: string, session?: ClientSession): Promise<boolean>;
}
