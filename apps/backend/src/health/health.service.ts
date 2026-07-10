import { Injectable, Inject } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { Connection } from 'mongoose';
import { MONGO_CONNECTION } from '../database/database.constants';
import { RedisService } from '../queue/redis.service';
import { QueueService } from '../queue/queue.service';

@Injectable()
export class HealthService extends HealthIndicator {
  constructor(
    @Inject(MONGO_CONNECTION) private readonly connection: Connection,
    private readonly redisService: RedisService,
    private readonly queueService: QueueService,
  ) {
    super();
  }

  async checkApp(): Promise<HealthIndicatorResult> {
    return this.getStatus('app', true, { uptime: process.uptime() });
  }

  async checkMongo(): Promise<HealthIndicatorResult> {
    const isHealthy = this.connection.readyState === 1;
    return this.getStatus('mongodb', isHealthy, {
      readyState: this.connection.readyState,
    });
  }

  async checkRedis(): Promise<HealthIndicatorResult> {
    const isHealthy = this.redisService.isHealthy();
    return this.getStatus('redis', isHealthy, {
      status: this.redisService.getStatus(),
    });
  }

  async checkQueues(): Promise<HealthIndicatorResult> {
    const queueStatuses = await this.queueService.getHealthStatus();
    const isHealthy = Object.values(queueStatuses).every((status) => status === 'healthy');
    return this.getStatus('queues', isHealthy, queueStatuses);
  }
}
