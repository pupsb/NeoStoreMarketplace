import { registerAs } from '@nestjs/config';

export interface CloudinaryConfig {
  url: string;
}

export default registerAs('cloudinary', (): CloudinaryConfig => ({
  url: process.env.CLOUDINARY_URL || '',
}));
