import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { AuditModule } from '@common/audit';
import { LoggerModule } from '@common/logger';
import { gameProviders } from './games.providers';
import { GamesRepository } from './games.repository';
import { GamesService } from './games.service';
import { GamesController } from './games.controller';

@Module({
  imports: [DatabaseModule, AuditModule, LoggerModule],
  providers: [...gameProviders, GamesRepository, GamesService],
  controllers: [GamesController],
  exports: [GamesService],
})
export class GamesModule {}
