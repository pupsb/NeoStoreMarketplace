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
import { GamesService } from './games.service';
import { AuthGuard } from '@common/guards/auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { Public } from '@common/decorators/public.decorator';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import { ZodValidationPipe } from '@common/pipes/zod-validation.pipe';
import { UserRole } from '@common/enums/user-role.enum';
import type { ICurrentUser } from '@common/interfaces/current-user.interface';
import { createGameSchema } from './dto/create-game.dto';
import { updateGameSchema } from './dto/update-game.dto';
import { queryGamesSchema } from './dto/query-games.dto';
import type { CreateGameDto } from './dto/create-game.dto';
import type { UpdateGameDto } from './dto/update-game.dto';
import type { QueryGamesDto } from './dto/query-games.dto';

@ApiTags('games')
@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Public()
  @Get()
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ZodValidationPipe(queryGamesSchema))
  @ApiOperation({ summary: 'List all games with search, filter, and pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'sort', required: false, type: String })
  @ApiQuery({ name: 'sortDir', required: false, enum: ['asc', 'desc'] })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'isFeatured', required: false, type: Boolean })
  @ApiQuery({ name: 'isPopular', required: false, type: Boolean })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Paginated list of games' })
  findAll(@Query() query: QueryGamesDto) {
    return this.gamesService.findAll(query);
  }

  @Public()
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a game by ID' })
  @ApiParam({ name: 'id', description: 'Game MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Game found' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Game not found' })
  findById(@Param('id') id: string) {
    return this.gamesService.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UsePipes(new ZodValidationPipe(createGameSchema))
  @ApiOperation({ summary: 'Create a new game (Admin only)' })
  @SwaggerResponse({ status: HttpStatus.CREATED, description: 'Game created successfully' })
  @SwaggerResponse({ status: HttpStatus.CONFLICT, description: 'Game name or slug already exists' })
  @SwaggerResponse({ status: HttpStatus.UNPROCESSABLE_ENTITY, description: 'Validation failed' })
  create(@Body() dto: CreateGameDto, @CurrentUser() user: ICurrentUser) {
    return this.gamesService.create(dto, user?.id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @UsePipes(new ZodValidationPipe(updateGameSchema))
  @ApiOperation({ summary: 'Update a game (Admin only)' })
  @ApiParam({ name: 'id', description: 'Game MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Game updated successfully' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Game not found' })
  @SwaggerResponse({ status: HttpStatus.CONFLICT, description: 'Game name or slug already exists' })
  update(@Param('id') id: string, @Body() dto: UpdateGameDto, @CurrentUser() user: ICurrentUser) {
    return this.gamesService.update(id, dto, user?.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft delete a game (Admin only)' })
  @ApiParam({ name: 'id', description: 'Game MongoDB ObjectId' })
  @SwaggerResponse({ status: HttpStatus.OK, description: 'Game deleted successfully' })
  @SwaggerResponse({ status: HttpStatus.NOT_FOUND, description: 'Game not found' })
  remove(@Param('id') id: string, @CurrentUser() user: ICurrentUser) {
    return this.gamesService.remove(id, user?.id);
  }
}
