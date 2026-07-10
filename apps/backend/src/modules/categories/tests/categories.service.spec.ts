import { Types } from 'mongoose';
import { CategoriesService } from '../categories.service';
import { CategoriesRepository } from '../categories.repository';
import { GamesService } from '@modules/games/games.service';
import { LoggerService } from '@common/logger';
import { AuditService } from '@common/audit';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { CategoryStatus } from '../category.constants';
import { CategoryDocument } from '../interfaces/category.interface';
import { ApiResponse } from '@common/responses/api-response';
import { GameResponseDto } from '@modules/games/dto';
import { GameStatus } from '@modules/games/game.constants';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let repository: jest.Mocked<CategoriesRepository>;
  let gamesService: jest.Mocked<GamesService>;
  let auditService: jest.Mocked<AuditService>;

  const mockGameId = new Types.ObjectId().toString();
  const mockCategoryId = new Types.ObjectId().toString();

  const mockCategory = {
    id: mockCategoryId,
    gameId: mockGameId,
    name: 'Starter Accounts',
    slug: 'starter-accounts',
    description: null,
    icon: null,
    banner: null,
    sortOrder: 0,
    isFeatured: false,
    status: CategoryStatus.ACTIVE,
    metadata: null,
    isDeleted: false,
    deletedAt: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as unknown as CategoryDocument;

  const mockGameResponse = {
    data: {
      id: mockGameId,
      name: 'Mobile Legends',
      slug: 'mobile-legends',
      status: GameStatus.ACTIVE,
    } as GameResponseDto,
  } as ApiResponse<GameResponseDto>;

  beforeEach(() => {
    repository = {
      findByGameId: jest.fn(),
      findByGameIdAndSlug: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      count: jest.fn(),
      existsByGameIdAndName: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn(),
    } as unknown as jest.Mocked<CategoriesRepository>;

    gamesService = {
      findById: jest.fn(),
    } as unknown as jest.Mocked<GamesService>;

    const mockLogger = {
      log: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    } as unknown as LoggerService;
    auditService = {
      record: jest.fn(),
      recordSecurityEvent: jest.fn(),
      recordBusinessEvent: jest.fn(),
    } as unknown as jest.Mocked<AuditService>;

    service = new CategoriesService(repository, gamesService, mockLogger, auditService);
  });

  describe('create', () => {
    it('should create a category successfully', async () => {
      gamesService.findById.mockResolvedValue(mockGameResponse);
      repository.existsByGameIdAndName.mockResolvedValue(false);
      repository.findByGameIdAndSlug.mockResolvedValue(null);
      repository.create.mockResolvedValue(mockCategory);

      const result = await service.create({
        gameId: mockGameId,
        name: 'Starter Accounts',
        sortOrder: 0,
        isFeatured: false,
        status: CategoryStatus.ACTIVE,
      });

      expect(result.data.slug).toBe('starter-accounts');
      expect(repository.create).toHaveBeenCalled();
      expect(auditService.record).toHaveBeenCalledWith('CATEGORY_CREATED', expect.any(Object));
    });

    it('should throw NotFoundException if game does not exist', async () => {
      gamesService.findById.mockRejectedValue(new NotFoundException('Game not found'));

      await expect(
        service.create({
          gameId: mockGameId,
          name: 'Starter Accounts',
          sortOrder: 0,
          isFeatured: false,
          status: CategoryStatus.ACTIVE,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ConflictException if category name exists in game', async () => {
      gamesService.findById.mockResolvedValue(mockGameResponse);
      repository.existsByGameIdAndName.mockResolvedValue(true);

      await expect(
        service.create({
          gameId: mockGameId,
          name: 'Starter Accounts',
          sortOrder: 0,
          isFeatured: false,
          status: CategoryStatus.ACTIVE,
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('update', () => {
    it('should regenerate slug and validate if name changes', async () => {
      repository.findById.mockResolvedValue(mockCategory);
      repository.existsByGameIdAndName.mockResolvedValue(false);
      repository.findByGameIdAndSlug.mockResolvedValue(null);
      repository.update.mockResolvedValue({
        ...mockCategory,
        name: 'Ranked Accounts',
        slug: 'ranked-accounts',
      } as unknown as CategoryDocument);

      const result = await service.update(mockCategoryId, { name: 'Ranked Accounts' });
      expect(result.data.slug).toBe('ranked-accounts');
      expect(repository.existsByGameIdAndName).toHaveBeenCalledWith(
        mockCategory.gameId.toString(),
        'Ranked Accounts',
      );
      expect(repository.findByGameIdAndSlug).toHaveBeenCalledWith(
        mockCategory.gameId.toString(),
        'ranked-accounts',
      );
    });

    it('should throw ConflictException if new name already exists in game', async () => {
      repository.findById.mockResolvedValue(mockCategory);
      repository.existsByGameIdAndName.mockResolvedValue(true);

      await expect(service.update(mockCategoryId, { name: 'Ranked Accounts' })).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('remove', () => {
    it('should soft delete category', async () => {
      repository.findById.mockResolvedValue(mockCategory);
      repository.softDelete.mockResolvedValue(true);

      const result = await service.remove(mockCategoryId, 'adminId');
      expect(result.data).toBeNull();
      expect(repository.softDelete).toHaveBeenCalledWith(mockCategoryId, 'adminId');
      expect(auditService.record).toHaveBeenCalledWith('CATEGORY_DELETED', expect.any(Object));
    });
  });
});
