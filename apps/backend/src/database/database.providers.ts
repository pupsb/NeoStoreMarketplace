import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import mongoose from 'mongoose';
import { MONGO_CONNECTION } from './database.constants';
import { getMongooseConfig } from './mongoose.config';

export const databaseProviders: Provider[] = [
  {
    provide: MONGO_CONNECTION,
    useFactory: async (configService: ConfigService): Promise<mongoose.Connection> => {
      const uri = configService.get<string>('database.uri');
      if (!uri) {
        throw new Error('Database connection URI not defined in configuration');
      }
      const client = await mongoose.connect(uri, getMongooseConfig());
      return client.connection;
    },
    inject: [ConfigService],
  },
];
