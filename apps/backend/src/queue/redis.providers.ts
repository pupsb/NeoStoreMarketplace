import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { REDIS_CLIENT } from './redis.constants';

export const redisProviders: Provider[] = [
  {
    provide: REDIS_CLIENT,
    useFactory: (configService: ConfigService): Redis => {
      const host = configService.get<string>('redis.host', 'localhost');
      const port = configService.get<number>('redis.port', 6379);
      const password = configService.get<string>('redis.password', '');

      return new Redis({
        host,
        port,
        password: password || undefined,
        maxRetriesPerRequest: null,
      });
    },
    inject: [ConfigService],
  },
];
