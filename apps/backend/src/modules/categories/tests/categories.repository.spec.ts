import { CategoriesRepository } from '../categories.repository';

describe('CategoriesRepository', () => {
  let repository: CategoriesRepository;
  let mockCategoryModel: {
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

    mockCategoryModel = {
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
    repository = new CategoriesRepository(mockCategoryModel as any);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findByGameId', () => {
    it('should call find with gameId and soft delete check', async () => {
      await repository.findByGameId('game123');
      expect(mockCategoryModel.find).toHaveBeenCalledWith(
        expect.objectContaining({ gameId: 'game123', isDeleted: { $ne: true } }),
        undefined,
        undefined,
      );
    });
  });

  describe('findByGameIdAndSlug', () => {
    it('should call findOne with gameId and slug', async () => {
      await repository.findByGameIdAndSlug('game123', 'starter-accounts');
      expect(mockCategoryModel.findOne).toHaveBeenCalledWith(
        expect.objectContaining({
          gameId: 'game123',
          slug: 'starter-accounts',
          isDeleted: { $ne: true },
        }),
        undefined,
        undefined,
      );
    });
  });

  describe('existsByGameIdAndName', () => {
    it('should return true if count > 0', async () => {
      mockCategoryModel.countDocuments.mockReturnValue({ exec: jest.fn().mockResolvedValue(1) });
      const exists = await repository.existsByGameIdAndName('game123', 'Starter Accounts');
      expect(exists).toBe(true);
      expect(mockCategoryModel.countDocuments).toHaveBeenCalledWith(
        expect.objectContaining({
          gameId: 'game123',
          name: expect.objectContaining({ $regex: expect.any(RegExp) }),
        }),
      );
    });

    it('should return false if count === 0', async () => {
      mockCategoryModel.countDocuments.mockReturnValue({ exec: jest.fn().mockResolvedValue(0) });
      const exists = await repository.existsByGameIdAndName('game123', 'Starter Accounts');
      expect(exists).toBe(false);
    });
  });

  describe('findAll', () => {
    it('should apply default pagination options', async () => {
      await repository.findAll({});
      expect(mockCategoryModel.find).toHaveBeenCalled();
    });
  });
});
