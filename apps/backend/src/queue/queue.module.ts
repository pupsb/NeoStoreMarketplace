import { Module, Global } from '@nestjs/common';
import { RedisModule } from '@queue/redis.module';
import { queueProviders } from '@queue/queue.providers';
import { QueueService } from '@queue/queue.service';

@Global()
@Module({
  imports: [RedisModule],
  providers: [...queueProviders, QueueService],
  exports: [...queueProviders, QueueService],
})
export class QueueModule {}
