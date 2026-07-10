import { GamesController } from '../games.controller';
import { GamesService } from '../games.service';
import { ApiResponse } from '@common/responses/api-response';
import { PaginationResponse } from '@common/responses/pagination-response';
import { GameStatus, GamePlatform } from '../game.constants';
import { GameResponseDto } from '../dto/game-response.dto';

describe('GamesController', () => {
  let controller: GamesController;
  let gamesService: jest.Mocked<GamesService>;

  const mockGameResponse: GameResponseDto = {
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
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  };

  beforeEach(() => {
    gamesService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    } as unknown as jest.Mocked<GamesService>;

    controller = new GamesController(gamesService);
  });

  describe('findAll', () => {
    it('should return paginated games', async () => {
      const paginatedResponse = new PaginationResponse([mockGameResponse], {
        total: 1,
        limit: 10,
        offset: 0,
      });
      gamesService.findAll.mockResolvedValue(paginatedResponse);

      const result = await controller.findAll({
        page: 1,
        limit: 10,
        sort: 'sortOrder',
        sortDir: 'asc',
      });

      expect(result.data).toHaveLength(1);
      expect(gamesService.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('findById', () => {
    it('should return a single game', async () => {
      gamesService.findById.mockResolvedValue(new ApiResponse(mockGameResponse));

      const result = await controller.findById('game123');
      expect(result.data.id).toBe('game123');
    });
  });

  describe('create', () => {
    it('should delegate to gamesService.create with userId', async () => {
      gamesService.create.mockResolvedValue(new ApiResponse(mockGameResponse));
      const mockUser = { id: 'admin1', email: 'admin@test.com', role: 'ADMIN' };

      await controller.create(
        {
          name: 'Mobile Legends',
          sortOrder: 0,
          isFeatured: false,
          isPopular: false,
          status: GameStatus.ACTIVE,
          supportedPlatforms: [],
        },
        mockUser,
      );

      expect(gamesService.create).toHaveBeenCalledWith(expect.any(Object), 'admin1');
    });
  });

  describe('update', () => {
    it('should delegate to gamesService.update', async () => {
      gamesService.update.mockResolvedValue(new ApiResponse(mockGameResponse));
      const mockUser = { id: 'admin1', email: 'admin@test.com', role: 'ADMIN' };

      await controller.update('game123', { isFeatured: true }, mockUser);
      expect(gamesService.update).toHaveBeenCalledWith('game123', { isFeatured: true }, 'admin1');
    });
  });

  describe('remove', () => {
    it('should delegate to gamesService.remove', async () => {
      gamesService.remove.mockResolvedValue(new ApiResponse(null));
      const mockUser = { id: 'admin1', email: 'admin@test.com', role: 'ADMIN' };

      const result = await controller.remove('game123', mockUser);
      expect(result.data).toBeNull();
      expect(gamesService.remove).toHaveBeenCalledWith('game123', 'admin1');
    });
  });
});
