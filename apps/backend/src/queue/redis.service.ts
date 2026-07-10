import { Injectable, OnApplicationShutdown, Logger, Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { REDIS_CLIENT } from '@common/constants';

@Injectable()
export class RedisService implements OnApplicationShutdown {
  private readonly logger = new Logger(RedisService.name);

  constructor(@Inject(REDIS_CLIENT) private readonly redisClient: Redis) {}

  async onApplicationShutdown() {
    this.logger.log('Disconnecting Redis client gracefully...');
    try {
      await this.redisClient.quit();
      this.logger.log('Redis client disconnected successfully.');
    } catch (error) {
      this.logger.error('Error disconnecting Redis client:', error);
      this.redisClient.disconnect();
    }
  }

  getClient(): Redis {
    return this.redisClient;
  }

  isHealthy(): boolean {
    return this.redisClient.status === 'ready';
  }

  getStatus(): string {
    return this.redisClient.status;
  }
}
