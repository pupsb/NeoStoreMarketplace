import { registerAs } from '@nestjs/config';

export interface SwaggerConfig {
  enabled: boolean;
}

export default registerAs('swagger', (): SwaggerConfig => ({
  enabled: process.env.SWAGGER_ENABLED === 'true',
}));
