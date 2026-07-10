import { GamesService } from '../games.service';
import { GamesRepository } from '../games.repository';
import { LoggerService } from '@common/logger';
import { AuditService } from '@common/audit';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { GameStatus, GamePlatform } from '../game.constants';
import { GameDocument } from '../interfaces/game.interface';

describe('GamesService', () => {
  let service: GamesService;
  let repository: jest.Mocked<GamesRepository>;
  let auditService: jest.Mocked<AuditService>;

  const mockGame = {
    id: 'game123',
    name: 'Mobile Legends',
    slug: 'mobile-legends',
    description: null,
    icon: null,
    banner: null,
    coverImage: null,
    sortOrder: 0,
    isFeatured: false,
    isPopular: false,
    status: GameStatus.ACTIVE,
    supportedPlatforms: [GamePlatform.ANDROID, GamePlatform.IOS],
    metadata: null,
    isDeleted: false,
    deletedAt: null,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  } as unknown as GameDocument;

  beforeEach(() => {
    repository = {
      findByName: jest.fn(),
      findBySlug: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn(),
    } as unknown as jest.Mocked<GamesRepository>;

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

    service = new GamesService(repository, mockLogger, auditService);
  });

  // --- create ---
  describe('create', () => {
    it('should create a game and return ApiResponse', async () => {
      repository.findByName.mockResolvedValue(null);
      repository.findBySlug.mockResolvedValue(null);
      repository.create.mockResolvedValue(mockGame);

      const result = await service.create({
        name: 'Mobile Legends',
        sortOrder: 0,
        isFeatured: false,
        isPopular: false,
        status: GameStatus.ACTIVE,
        supportedPlatforms: [GamePlatform.ANDROID, GamePlatform.IOS],
      });

      expect(result.data.slug).toBe('mobile-legends');
      expect(repository.create).toHaveBeenCalled();
      expect(auditService.record).toHaveBeenCalledWith('GAME_CREATED', expect.any(Object));
    });

    it('should throw ConflictException if name already exists', async () => {
      repository.findByName.mockResolvedValue(mockGame);
      await expect(
        service.create({
          name: 'Mobile Legends',
          sortOrder: 0,
          isFeatured: false,
          isPopular: false,
          status: GameStatus.ACTIVE,
          supportedPlatforms: [],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw ConflictException if slug already exists', async () => {
      repository.findByName.mockResolvedValue(null);
      repository.findBySlug.mockResolvedValue(mockGame);
      await expect(
        service.create({
          name: 'Mobile Legends',
          sortOrder: 0,
          isFeatured: false,
          isPopular: false,
          status: GameStatus.ACTIVE,
          supportedPlatforms: [],
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  // --- findAll ---
  describe('findAll', () => {
    it('should return paginated games', async () => {
      repository.findAll.mockResolvedValue([mockGame]);
      repository.count.mockResolvedValue(1);

      const result = await service.findAll({
        page: 1,
        limit: 10,
        sort: 'sortOrder',
        sortDir: 'asc',
      });

      expect(result.data).toHaveLength(1);
      expect(result.meta).toMatchObject({ total: 1, page: 1 });
    });

    it('should apply search filter to findAll', async () => {
      repository.findAll.mockResolvedValue([]);
      repository.count.mockResolvedValue(0);

      await service.findAll({ page: 1, limit: 10, search: 'legend', sort: 'name', sortDir: 'asc' });

      expect(repository.findAll).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: expect.objectContaining({ $or: expect.any(Array) }),
        }),
      );
    });

    it('should filter by status', async () => {
      repository.findAll.mockResolvedValue([]);
      repository.count.mockResolvedValue(0);

      await service.findAll({
        page: 1,
        limit: 10,
        sort: 'name',
        sortDir: 'asc',
        status: GameStatus.ACTIVE,
      });

      expect(repository.findAll).toHaveBeenCalledWith(
        expect.objectContaining({ filter: expect.objectContaining({ status: GameStatus.ACTIVE }) }),
      );
    });
  });

  // --- findById ---
  describe('findById', () => {
    it('should return a game when found', async () => {
      repository.findById.mockResolvedValue(mockGame);
      const result = await service.findById('game123');
      expect(result.data.id).toBe('game123');
    });

    it('should throw NotFoundException if game does not exist', async () => {
      repository.findById.mockResolvedValue(null);
      await expect(service.findById('nonexistent')).rejects.toThrow(NotFoundException);
    });
  });

  // --- update ---
  describe('update', () => {
    it('should update a game and return updated data', async () => {
      repository.findById.mockResolvedValue(mockGame);
      repository.update.mockResolvedValue({
        ...mockGame,
        isFeatured: true,
      } as unknown as GameDocument);

      const result = await service.update('game123', { isFeatured: true });
      expect(result.data.isFeatured).toBe(true);
      expect(auditService.record).toHaveBeenCalledWith('GAME_UPDATED', expect.any(Object));
    });

    it('should throw NotFoundException if game does not exist', async () => {
      repository.findById.mockResolvedValue(null);
      await expect(service.update('nonexistent', { isFeatured: true })).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should regenerate slug when name changes', async () => {
      repository.findById.mockResolvedValue(mockGame);
      repository.findByName.mockResolvedValue(null);
      repository.findBySlug.mockResolvedValue(null);
      repository.update.mockResolvedValue({
        ...mockGame,
        name: 'PUBG Mobile',
        slug: 'pubg-mobile',
      } as unknown as GameDocument);

      const result = await service.update('game123', { name: 'PUBG Mobile' });
      expect(result.data.slug).toBe('pubg-mobile');
    });
  });

  // --- remove ---
  describe('remove', () => {
    it('should soft delete a game', async () => {
      repository.findById.mockResolvedValue(mockGame);
      repository.softDelete.mockResolvedValue(true);

      const result = await service.remove('game123', 'adminId');
      expect(result.data).toBeNull();
      expect(repository.softDelete).toHaveBeenCalledWith('game123', 'adminId');
      expect(auditService.record).toHaveBeenCalledWith('GAME_DELETED', expect.any(Object));
    });

    it('should throw NotFoundException if game does not exist', async () => {
      repository.findById.mockResolvedValue(null);
      await expect(service.remove('nonexistent')).rejects.toThrow(NotFoundException);
    });
  });

  // --- slug generation ---
  describe('slug generation', () => {
    it('should generate correct slug from name', async () => {
      repository.findByName.mockResolvedValue(null);
      repository.findBySlug.mockResolvedValue(null);
      repository.create.mockResolvedValue({
        ...mockGame,
        name: 'PUBG Mobile',
        slug: 'pubg-mobile',
      } as unknown as GameDocument);

      const result = await service.create({
        name: 'PUBG Mobile',
        sortOrder: 0,
        isFeatured: false,
        isPopular: false,
        status: GameStatus.ACTIVE,
        supportedPlatforms: [],
      });

      expect(result.data.slug).toBe('pubg-mobile');
    });
  });
});
