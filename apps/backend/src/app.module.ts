import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { configurations, validateEnvironment } from '@config';
import { DatabaseModule } from '@database/database.module';
import { QueueModule } from '@queue/queue.module';
import { HealthModule } from '@health/health.module';
import { LoggerModule } from '@common/logger';
import { AuditModule } from '@common/audit';
import { RequestIdMiddleware } from '@common/middleware/request-id.middleware';
import { GamesModule } from '@modules/games/games.module';
import { CategoriesModule } from '@modules/categories/categories.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: configurations,
      validate: validateEnvironment,
      envFilePath: ['.env.local', '.env'],
    }),
    PinoLoggerModule.forRoot({
      pinoHttp: {
        level: process.env.LOG_LEVEL || 'info',
        transport:
          process.env.NODE_ENV !== 'production'
            ? { target: 'pino-pretty', options: { colorize: true } }
            : undefined,
      },
    }),
    DatabaseModule,
    QueueModule,
    HealthModule,
    LoggerModule,
    AuditModule,
    GamesModule,
    CategoriesModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
