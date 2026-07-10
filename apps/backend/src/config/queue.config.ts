import { registerAs } from '@nestjs/config';

export interface QueueConfig {
  prefix: string;
}

export default registerAs('queue', (): QueueConfig => ({
  prefix: process.env.QUEUE_PREFIX || 'gamemarket',
}));
