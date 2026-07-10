import { Module, Global } from '@nestjs/common';
import { redisProviders } from '@queue/redis.providers';
import { RedisService } from '@queue/redis.service';

@Global()
@Module({
  providers: [...redisProviders, RedisService],
  exports: [...redisProviders, RedisService],
})
export class RedisModule {}
