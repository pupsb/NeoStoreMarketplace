import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { AuditModule } from '@common/audit';
import { LoggerModule } from '@common/logger';
import { GamesModule } from '@modules/games/games.module';
import { categoryProviders } from './categories.providers';
import { CategoriesRepository } from './categories.repository';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';

@Module({
  imports: [DatabaseModule, AuditModule, LoggerModule, GamesModule],
  providers: [...categoryProviders, CategoriesRepository, CategoriesService],
  controllers: [CategoriesController],
  exports: [CategoriesService],
})
export class CategoriesModule {}
