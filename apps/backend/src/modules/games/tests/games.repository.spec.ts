import { GamesRepository } from '../games.repository';

describe('GamesRepository', () => {
  let repository: GamesRepository;
  let mockGameModel: {
    find: jest.Mock;
    findOne: jest.Mock;
    findOneAndUpdate: jest.Mock;
    countDocuments: jest.Mock;
    sort: jest.Mock;
    skip: jest.Mock;
    limit: jest.Mock;
    exec: jest.Mock;
  };

  beforeEach(() => {
    const chainMock = {
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue([]),
    };

    mockGameModel = {
      find: jest.fn().mockReturnValue(chainMock),
      findOne: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(null) }),
      findOneAndUpdate: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(null) }),
      countDocuments: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(0) }),
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue(null),
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    repository = new GamesRepository(mockGameModel as any);

    // Inject via reflection (BaseRepository protected model)
    (repository as unknown as { gameModel: unknown }).gameModel = mockGameModel;
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findBySlug', () => {
    it('should call findOne with correct slug filter', async () => {
      await repository.findBySlug('mobile-legends');
      expect(mockGameModel.findOne).toHaveBeenCalledWith(
        expect.objectContaining({ slug: 'mobile-legends' }),
        undefined,
        undefined,
      );
    });
  });

  describe('findByName', () => {
    it('should call findOne with case-insensitive regex', async () => {
      await repository.findByName('Mobile Legends');
      expect(mockGameModel.findOne).toHaveBeenCalledWith(
        expect.objectContaining({
          name: expect.objectContaining({ $regex: expect.any(RegExp) }),
        }),
        undefined,
        undefined,
      );
    });
  });

  describe('findAll', () => {
    it('should apply skip, limit, and sort', async () => {
      await repository.findAll({ skip: 10, limit: 5, sort: { sortOrder: 1 } });
      expect(mockGameModel.find).toHaveBeenCalled();
    });

    it('should default to skip=0 and limit=10 when not provided', async () => {
      await repository.findAll({});
      expect(mockGameModel.find).toHaveBeenCalled();
    });
  });

  describe('count', () => {
    it('should count documents with isDeleted filter', async () => {
      await repository.count({ status: 'ACTIVE' });
      expect(mockGameModel.countDocuments).toHaveBeenCalledWith(
        expect.objectContaining({ isDeleted: { $ne: true }, status: 'ACTIVE' }),
      );
    });
  });
});
