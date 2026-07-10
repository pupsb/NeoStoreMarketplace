import { Injectable, Inject } from '@nestjs/common';
import { FilterQuery, Model, SortOrder } from 'mongoose';
import { BaseRepository } from '@common/repositories/base.repository';
import { CATEGORY_MODEL } from './category.constants';
import { CategoryDocument } from './interfaces/category.interface';

@Injectable()
export class CategoriesRepository extends BaseRepository<CategoryDocument> {
  constructor(@Inject(CATEGORY_MODEL) private readonly categoryModel: Model<CategoryDocument>) {
    super(categoryModel);
  }

  async findByGameId(gameId: string): Promise<CategoryDocument[]> {
    return this.find({ gameId } as FilterQuery<CategoryDocument>);
  }

  async findByGameIdAndSlug(gameId: string, slug: string): Promise<CategoryDocument | null> {
    return this.findOne({ gameId, slug } as FilterQuery<CategoryDocument>);
  }

  async findAll(options: {
    filter?: FilterQuery<CategoryDocument>;
    skip?: number;
    limit?: number;
    sort?: Record<string, SortOrder>;
  }): Promise<CategoryDocument[]> {
    const { filter = {}, skip = 0, limit = 10, sort = { sortOrder: 1 } } = options;
    return this.categoryModel
      .find({ isDeleted: { $ne: true }, ...filter })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .exec() as unknown as Promise<CategoryDocument[]>;
  }

  async count(filter: FilterQuery<CategoryDocument> = {}): Promise<number> {
    return this.categoryModel.countDocuments({ isDeleted: { $ne: true }, ...filter }).exec();
  }

  async existsByGameIdAndName(gameId: string, name: string): Promise<boolean> {
    const count = await this.categoryModel
      .countDocuments({
        isDeleted: { $ne: true },
        gameId,
        name: { $regex: new RegExp(`^${name}$`, 'i') },
      })
      .exec();
    return count > 0;
  }
}
