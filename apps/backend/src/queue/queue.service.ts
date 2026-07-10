import { Injectable, OnApplicationShutdown, Logger, Inject } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class QueueService implements OnApplicationShutdown {
  private readonly logger = new Logger(QueueService.name);
  private readonly queues: Map<string, Queue> = new Map();

  constructor(
    @Inject('QUEUE_GM_NOTIFICATIONS') private notificationsQueue: Queue,
    @Inject('QUEUE_GM_SEARCH') private searchQueue: Queue,
    @Inject('QUEUE_GM_IMAGES') private imagesQueue: Queue,
    @Inject('QUEUE_GM_ANALYTICS') private analyticsQueue: Queue,
  ) {
    this.queues.set('gm.notifications', this.notificationsQueue);
    this.queues.set('gm.search', this.searchQueue);
    this.queues.set('gm.images', this.imagesQueue);
    this.queues.set('gm.analytics', this.analyticsQueue);
  }

  async onApplicationShutdown() {
    this.logger.log('Closing all BullMQ queues gracefully...');
    for (const [name, queue] of this.queues.entries()) {
      try {
        await queue.close();
        this.logger.log(`Queue ${name} closed successfully.`);
      } catch (error) {
        this.logger.error(`Error closing queue ${name}:`, error);
      }
    }
  }

  getQueues(): Map<string, Queue> {
    return this.queues;
  }

  async getHealthStatus(): Promise<Record<string, string>> {
    const health: Record<string, string> = {};
    for (const [name, queue] of this.queues.entries()) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const client = (await queue.client) as any;
        const isHealthy = await client.ping();
        health[name] = isHealthy === 'PONG' ? 'healthy' : 'unhealthy';
      } catch {
        health[name] = 'unhealthy';
      }
    }
    return health;
  }
}
