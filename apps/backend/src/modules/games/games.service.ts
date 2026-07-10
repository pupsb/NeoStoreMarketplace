import { Injectable } from '@nestjs/common';
import { FilterQuery, SortOrder } from 'mongoose';
import { GamesRepository } from './games.repository';
import { LoggerService } from '@common/logger';
import { AuditService } from '@common/audit';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { StringUtil } from '@common/utils/string.util';
import { PaginationUtil } from '@common/utils/pagination.util';
import { ApiResponse } from '@common/responses/api-response';
import { PaginationResponse } from '@common/responses/pagination-response';
import type { CreateGameDto } from './dto/create-game.dto';
import type { UpdateGameDto } from './dto/update-game.dto';
import type { QueryGamesDto } from './dto/query-games.dto';
import type { GameResponseDto } from './dto/game-response.dto';
import { GameDocument } from './interfaces/game.interface';
import { GameStatus } from './game.constants';

@Injectable()
export class GamesService {
  constructor(
    private readonly gamesRepository: GamesRepository,
    private readonly logger: LoggerService,
    private readonly auditService: AuditService,
  ) {}

  async create(dto: CreateGameDto, userId?: string): Promise<ApiResponse<GameResponseDto>> {
    // Validate name uniqueness
    const existing = await this.gamesRepository.findByName(dto.name);
    if (existing) {
      throw new ConflictException(`A game with the name "${dto.name}" already exists`);
    }

    // Generate and validate slug uniqueness
    const slug = StringUtil.slugify(dto.name);
    const slugExists = await this.gamesRepository.findBySlug(slug);
    if (slugExists) {
      throw new ConflictException(`A game with slug "${slug}" already exists`);
    }

    const game = await this.gamesRepository.create({
      ...dto,
      slug,
      createdBy: userId as unknown as GameDocument['createdBy'],
      updatedBy: userId as unknown as GameDocument['updatedBy'],
    } as Partial<GameDocument>);

    this.auditService.record('GAME_CREATED', {
      gameId: game.id as string,
      name: game.name,
      slug: game.slug,
      createdBy: userId ?? 'system',
    });

    return new ApiResponse(this.toResponseDto(game));
  }

  async findAll(query: QueryGamesDto): Promise<PaginationResponse<GameResponseDto>> {
    const { page, limit, search, sort, sortDir, status, isFeatured, isPopular } = query;
    const skip = PaginationUtil.getOffset(page, limit);

    let filter: FilterQuery<GameDocument> = {};

    if (status) {
      filter = { ...filter, status };
    }
    if (isFeatured !== undefined) {
      filter = { ...filter, isFeatured };
    }
    if (isPopular !== undefined) {
      filter = { ...filter, isPopular };
    }
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter = {
        ...filter,
        $or: [
          { name: { $regex: escaped, $options: 'i' } },
          { slug: { $regex: escaped, $options: 'i' } },
        ],
      };
    }

    const sortQuery: Record<string, SortOrder> = { [sort]: sortDir === 'asc' ? 1 : -1 };

    const [games, total] = await Promise.all([
      this.gamesRepository.findAll({ filter, skip, limit, sort: sortQuery }),
      this.gamesRepository.count(filter),
    ]);

    return new PaginationResponse(
      games.map((g) => this.toResponseDto(g)),
      { total, limit, offset: skip, page, totalPages: PaginationUtil.getTotalPages(total, limit) },
    );
  }

  async findById(id: string): Promise<ApiResponse<GameResponseDto>> {
    const game = await this.gamesRepository.findById(id);
    if (!game) {
      throw new NotFoundException(`Game with id "${id}" not found`);
    }
    return new ApiResponse(this.toResponseDto(game));
  }

  async update(
    id: string,
    dto: UpdateGameDto,
    userId?: string,
  ): Promise<ApiResponse<GameResponseDto>> {
    const game = await this.gamesRepository.findById(id);
    if (!game) {
      throw new NotFoundException(`Game with id "${id}" not found`);
    }

    const updateData: Record<string, unknown> = {
      ...dto,
      updatedBy: userId,
    };

    // If name changed, regenerate slug and validate uniqueness
    if (dto.name && dto.name !== game.name) {
      const nameConflict = await this.gamesRepository.findByName(dto.name);
      if (nameConflict && (nameConflict.id as string) !== id) {
        throw new ConflictException(`A game with the name "${dto.name}" already exists`);
      }

      const newSlug = StringUtil.slugify(dto.name);
      if (newSlug !== game.slug) {
        const slugConflict = await this.gamesRepository.findBySlug(newSlug);
        if (slugConflict && (slugConflict.id as string) !== id) {
          throw new ConflictException(`A game with slug "${newSlug}" already exists`);
        }
        updateData.slug = newSlug;
      }
    }

    const updated = await this.gamesRepository.update(id, updateData, userId);
    if (!updated) {
      throw new NotFoundException(`Game with id "${id}" not found`);
    }

    this.auditService.record('GAME_UPDATED', {
      gameId: id,
      updatedBy: userId ?? 'system',
      changes: Object.keys(dto),
    });

    return new ApiResponse(this.toResponseDto(updated));
  }

  async remove(id: string, userId?: string): Promise<ApiResponse<null>> {
    const game = await this.gamesRepository.findById(id);
    if (!game) {
      throw new NotFoundException(`Game with id "${id}" not found`);
    }

    await this.gamesRepository.softDelete(id, userId);

    this.auditService.record('GAME_DELETED', {
      gameId: id,
      name: game.name,
      deletedBy: userId ?? 'system',
    });

    return new ApiResponse(null);
  }

  private toResponseDto(game: GameDocument): GameResponseDto {
    return {
      id: game.id as string,
      name: game.name,
      slug: game.slug,
      description: game.description ?? null,
      icon: game.icon ?? null,
      banner: game.banner ?? null,
      coverImage: game.coverImage ?? null,
      sortOrder: game.sortOrder,
      isFeatured: game.isFeatured,
      isPopular: game.isPopular,
      status: game.status as GameStatus,
      supportedPlatforms: game.supportedPlatforms,
      metadata: game.metadata ?? null,
      createdAt: game.createdAt,
      updatedAt: game.updatedAt,
    };
  }
}
