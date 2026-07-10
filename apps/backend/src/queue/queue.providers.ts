import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import Redis from 'ioredis';
import { REDIS_CLIENT } from './redis.constants';
import { QUEUES_LIST } from './queue.constants';

export const queueProviders: Provider[] = QUEUES_LIST.map((queueName) => ({
  provide: `QUEUE_${queueName.toUpperCase().replace('.', '_')}`,
  useFactory: (configService: ConfigService, redisClient: Redis): Queue => {
    const prefix = configService.get<string>('queue.prefix', 'gamemarket');
    return new Queue(queueName, {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      connection: redisClient as any,
      prefix,
    });
  },
  inject: [ConfigService, REDIS_CLIENT],
}));
