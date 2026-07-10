import { Injectable, OnApplicationShutdown, Logger, Inject } from '@nestjs/common';
import { Connection } from 'mongoose';
import { MONGO_CONNECTION } from './database.constants';

@Injectable()
export class DatabaseService implements OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseService.name);

  constructor(@Inject(MONGO_CONNECTION) private readonly connection: Connection) {}

  async onApplicationShutdown() {
    this.logger.log('Closing MongoDB connection pool gracefully...');
    try {
      await this.connection.close();
      this.logger.log('MongoDB connection closed successfully.');
    } catch (error) {
      this.logger.error('Error closing MongoDB connection:', error);
    }
  }

  getConnectionState(): number {
    return this.connection.readyState;
  }
}
