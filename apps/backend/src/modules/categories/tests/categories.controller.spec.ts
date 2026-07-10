import { Types } from 'mongoose';
import { CategoriesController } from '../categories.controller';
import { CategoriesService } from '../categories.service';
import { ApiResponse } from '@common/responses/api-response';
import { PaginationResponse } from '@common/responses/pagination-response';
import { CategoryStatus } from '../category.constants';
import { CategoryResponseDto } from '../dto/category-response.dto';

describe('CategoriesController', () => {
  let controller: CategoriesController;
  let categoriesService: jest.Mocked<CategoriesService>;

  const mockCategoryResponse: CategoryResponseDto = {
    id: new Types.ObjectId().toString(),
    gameId: new Types.ObjectId().toString(),
    name: 'Starter Accounts',
    slug: 'starter-accounts',
    description: null,
    icon: null,
    banner: null,
    sortOrder: 0,
    isFeatured: false,
    status: CategoryStatus.ACTIVE,
    metadata: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    categoriesService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    } as unknown as jest.Mocked<CategoriesService>;

    controller = new CategoriesController(categoriesService);
  });

  describe('findAll', () => {
    it('should return paginated categories', async () => {
      const paginatedResponse = new PaginationResponse([mockCategoryResponse], {
        total: 1,
        limit: 10,
        offset: 0,
      });
      categoriesService.findAll.mockResolvedValue(paginatedResponse);

      const result = await controller.findAll({
        page: 1,
        limit: 10,
        sort: 'sortOrder',
        sortDir: 'asc',
      });

      expect(result.data).toHaveLength(1);
      expect(categoriesService.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('findById', () => {
    it('should return a single category', async () => {
      categoriesService.findById.mockResolvedValue(new ApiResponse(mockCategoryResponse));

      const result = await controller.findById(mockCategoryResponse.id);
      expect(result.data.id).toBe(mockCategoryResponse.id);
    });
  });

  describe('create', () => {
    it('should delegate to categoriesService.create', async () => {
      categoriesService.create.mockResolvedValue(new ApiResponse(mockCategoryResponse));
      const mockUser = { id: 'admin1', email: 'admin@test.com', role: 'ADMIN' };

      await controller.create(
        {
          gameId: mockCategoryResponse.gameId,
          name: 'Starter Accounts',
          sortOrder: 0,
          isFeatured: false,
          status: CategoryStatus.ACTIVE,
        },
        mockUser,
      );

      expect(categoriesService.create).toHaveBeenCalledWith(expect.any(Object), 'admin1');
    });
  });
});
