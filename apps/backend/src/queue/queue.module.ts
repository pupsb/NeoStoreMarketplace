import { Module, Global } from '@nestjs/common';
import { RedisModule } from './redis.module';
import { queueProviders } from './queue.providers';
import { QueueService } from './queue.service';

@Global()
@Module({
  imports: [RedisModule],
  providers: [...queueProviders, QueueService],
  exports: [...queueProviders, QueueService],
})
export class QueueModule {}
