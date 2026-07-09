import { registerAs } from '@nestjs/config';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  appName: string;
  apiPrefix: string;
  logLevel: string;
}

export default registerAs('app', (): AppConfig => ({
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  appName: process.env.APP_NAME || 'GameMarket API',
  apiPrefix: process.env.API_PREFIX || 'api/v1',
  logLevel: process.env.LOG_LEVEL || 'info',
}));
