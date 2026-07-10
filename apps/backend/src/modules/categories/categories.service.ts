import { Injectable } from '@nestjs/common';
import { FilterQuery, SortOrder } from 'mongoose';
import { CategoriesRepository } from './categories.repository';
import { GamesService } from '@modules/games/games.service';
import { LoggerService } from '@common/logger';
import { AuditService } from '@common/audit';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { StringUtil } from '@common/utils/string.util';
import { PaginationUtil } from '@common/utils/pagination.util';
import { ApiResponse } from '@common/responses/api-response';
import { PaginationResponse } from '@common/responses/pagination-response';
import type { CreateCategoryDto } from './dto/create-category.dto';
import type { UpdateCategoryDto } from './dto/update-category.dto';
import type { QueryCategoriesDto } from './dto/query-categories.dto';
import type { CategoryResponseDto } from './dto/category-response.dto';
import { CategoryDocument } from './interfaces/category.interface';
import { CategoryStatus } from './category.constants';

@Injectable()
export class CategoriesService {
  constructor(
    private readonly categoriesRepository: CategoriesRepository,
    private readonly gamesService: GamesService,
    private readonly logger: LoggerService,
    private readonly auditService: AuditService,
  ) {}

  async create(dto: CreateCategoryDto, userId?: string): Promise<ApiResponse<CategoryResponseDto>> {
    // 1. Verify game exists
    try {
      await this.gamesService.findById(dto.gameId);
    } catch {
      throw new NotFoundException(`Game with id "${dto.gameId}" not found`);
    }

    // 2. Validate per-game name uniqueness
    const nameExists = await this.categoriesRepository.existsByGameIdAndName(dto.gameId, dto.name);
    if (nameExists) {
      throw new ConflictException(
        `A category with the name "${dto.name}" already exists in this game`,
      );
    }

    // 3. Generate and validate per-game slug uniqueness
    const slug = StringUtil.slugify(dto.name);
    const slugExists = await this.categoriesRepository.findByGameIdAndSlug(dto.gameId, slug);
    if (slugExists) {
      throw new ConflictException(`A category with slug "${slug}" already exists in this game`);
    }

    const category = await this.categoriesRepository.create({
      ...dto,
      slug,
      createdBy: userId as unknown as CategoryDocument['createdBy'],
      updatedBy: userId as unknown as CategoryDocument['updatedBy'],
    } as unknown as Partial<CategoryDocument>);

    this.auditService.record('CATEGORY_CREATED', {
      categoryId: category.id as string,
      gameId: dto.gameId,
      name: category.name,
      slug: category.slug,
      createdBy: userId ?? 'system',
    });

    return new ApiResponse(this.toResponseDto(category));
  }

  async findAll(query: QueryCategoriesDto): Promise<PaginationResponse<CategoryResponseDto>> {
    const { page, limit, search, sort, sortDir, gameId, status, isFeatured } = query;
    const skip = PaginationUtil.getOffset(page, limit);

    let filter: FilterQuery<CategoryDocument> = {};

    if (gameId) {
      filter = { ...filter, gameId };
    }
    if (status) {
      filter = { ...filter, status };
    }
    if (isFeatured !== undefined) {
      filter = { ...filter, isFeatured };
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

    const [categories, total] = await Promise.all([
      this.categoriesRepository.findAll({ filter, skip, limit, sort: sortQuery }),
      this.categoriesRepository.count(filter),
    ]);

    return new PaginationResponse(
      categories.map((c) => this.toResponseDto(c)),
      { total, limit, offset: skip, page, totalPages: PaginationUtil.getTotalPages(total, limit) },
    );
  }

  async findById(id: string): Promise<ApiResponse<CategoryResponseDto>> {
    const category = await this.categoriesRepository.findById(id);
    if (!category) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }
    return new ApiResponse(this.toResponseDto(category));
  }

  async update(
    id: string,
    dto: UpdateCategoryDto,
    userId?: string,
  ): Promise<ApiResponse<CategoryResponseDto>> {
    const category = await this.categoriesRepository.findById(id);
    if (!category) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }

    const updateData: Record<string, unknown> = {
      ...dto,
      updatedBy: userId,
    };

    // If name changed, regenerate slug and validate per-game uniqueness
    if (dto.name && dto.name !== category.name) {
      const gameIdStr = category.gameId.toString();

      const nameConflict = await this.categoriesRepository.existsByGameIdAndName(
        gameIdStr,
        dto.name,
      );
      if (nameConflict) {
        throw new ConflictException(
          `A category with the name "${dto.name}" already exists in this game`,
        );
      }

      const newSlug = StringUtil.slugify(dto.name);
      if (newSlug !== category.slug) {
        const slugConflict = await this.categoriesRepository.findByGameIdAndSlug(
          gameIdStr,
          newSlug,
        );
        if (slugConflict && (slugConflict.id as string) !== id) {
          throw new ConflictException(
            `A category with slug "${newSlug}" already exists in this game`,
          );
        }
        updateData.slug = newSlug;
      }
    }

    const updated = await this.categoriesRepository.update(id, updateData, userId);
    if (!updated) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }

    this.auditService.record('CATEGORY_UPDATED', {
      categoryId: id,
      gameId: category.gameId.toString(),
      updatedBy: userId ?? 'system',
      changes: Object.keys(dto),
    });

    return new ApiResponse(this.toResponseDto(updated));
  }

  async remove(id: string, userId?: string): Promise<ApiResponse<null>> {
    const category = await this.categoriesRepository.findById(id);
    if (!category) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }

    await this.categoriesRepository.softDelete(id, userId);

    this.auditService.record('CATEGORY_DELETED', {
      categoryId: id,
      gameId: category.gameId.toString(),
      name: category.name,
      deletedBy: userId ?? 'system',
    });

    return new ApiResponse(null);
  }

  private toResponseDto(category: CategoryDocument): CategoryResponseDto {
    return {
      id: category.id as string,
      gameId: category.gameId.toString(),
      name: category.name,
      slug: category.slug,
      description: category.description ?? null,
      icon: category.icon ?? null,
      banner: category.banner ?? null,
      sortOrder: category.sortOrder,
      isFeatured: category.isFeatured,
      status: category.status as CategoryStatus,
      metadata: category.metadata ?? null,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }
}
