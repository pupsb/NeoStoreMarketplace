import { Injectable, Inject } from '@nestjs/common';
import { FilterQuery, Model, SortOrder } from 'mongoose';
import { BaseRepository } from '@common/repositories/base.repository';
import { GAME_MODEL } from './game.constants';
import { GameDocument } from './interfaces/game.interface';

@Injectable()
export class GamesRepository extends BaseRepository<GameDocument> {
  constructor(@Inject(GAME_MODEL) private readonly gameModel: Model<GameDocument>) {
    super(gameModel);
  }

  async findBySlug(slug: string): Promise<GameDocument | null> {
    return this.findOne({ slug });
  }

  async findByName(name: string): Promise<GameDocument | null> {
    return this.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
  }

  async findAll(options: {
    filter?: FilterQuery<GameDocument>;
    skip?: number;
    limit?: number;
    sort?: Record<string, SortOrder>;
  }): Promise<GameDocument[]> {
    const { filter = {}, skip = 0, limit = 10, sort = { sortOrder: 1 } } = options;
    return this.gameModel
      .find({ isDeleted: { $ne: true }, ...filter })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .exec() as unknown as Promise<GameDocument[]>;
  }

  async count(filter: FilterQuery<GameDocument> = {}): Promise<number> {
    return this.gameModel.countDocuments({ isDeleted: { $ne: true }, ...filter }).exec();
  }
}
