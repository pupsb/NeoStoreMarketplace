import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { AuthGuard } from '@common/guards/auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { Public } from '@common/decorators/public.decorator';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import { ZodValidationPipe } from '@common/pipes/zod-validation.pipe';
import { UserRole } from '@common/enums/user-role.enum';
import type { ICurrentUser } from '@common/interfaces/current-user.interface';
import { createCategorySchema } from './dto/create-category.dto';
import { updateCategorySchema } from './dto/update-category.dto';
import { queryCategoriesSchema } from './dto/query-categories.dto';
import type { CreateCategoryDto } from './dto/create-category.dto';
import type { UpdateCategoryDto } from './dto/update-category.dto';
import type { QueryCategoriesDto } from './dto/query-categories.dto';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Public()
  @Get()
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ZodValidationPipe(queryCategoriesSchema))
  @ApiOperation({ summary: 'List all categories with search, filter, and pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'sort', required: false, type: String })
  @ApiQuery({ name: 'sortDir', required: false, enum: ['asc', 'desc'] })
  @ApiQuery({ name: 'gameId', required: false, type: String })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'isFeatured', required: false, type: Boolean })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Paginated list of categories' })
  findAll(@Query() query: QueryCategoriesDto) {
    return this.categoriesService.findAll(query);
  }

  @Public()
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a category by ID' })
  @ApiParam({ name: 'id', description: 'Category MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Category found' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Category not found' })
  findById(@Param('id') id: string) {
    return this.categoriesService.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UsePipes(new ZodValidationPipe(createCategorySchema))
  @ApiOperation({ summary: 'Create a new category (Admin only)' })
  @SwaggerResponse({ status: HttpStatus.CREATED, description: 'Category created successfully' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Game not found' })
  @SwaggerResponse({
    status: HttpStatus.CONFLICT,
    description: 'Category name or slug already exists in this game',
  })
  @SwaggerResponse({ status: HttpStatus.UNPROCESSABLE_ENTITY, description: 'Validation failed' })
  create(@Body() dto: CreateCategoryDto, @CurrentUser() user: ICurrentUser) {
    return this.categoriesService.create(dto, user?.id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UsePipes(new ZodValidationPipe(updateCategorySchema))
  @ApiOperation({ summary: 'Update a category (Admin only)' })
  @ApiParam({ name: 'id', description: 'Category MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Category updated successfully' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Category not found' })
  @SwaggerResponse({
    status: HttpStatus.CONFLICT,
    description: 'Category name or slug already exists in this game',
  })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.categoriesService.update(id, dto, user?.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft delete a category (Admin only)' })
  @ApiParam({ name: 'id', description: 'Category MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Category deleted successfully' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Category not found' })
  remove(@Param('id') id: string, @CurrentUser() user: ICurrentUser) {
    return this.categoriesService.remove(id, user?.id);
  }
}
