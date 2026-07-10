import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class LoggerService implements NestLoggerService {
  constructor(private readonly pinoLogger: PinoLogger) {}

  log(message: unknown, ...optionalParams: unknown[]) {
    this.pinoLogger.info(message as string, ...optionalParams);
  }

  warn(message: unknown, ...optionalParams: unknown[]) {
    this.pinoLogger.warn(message as string, ...optionalParams);
  }

  error(message: unknown, ...optionalParams: unknown[]) {
    this.pinoLogger.error(message as string, ...optionalParams);
  }

  debug(message: unknown, ...optionalParams: unknown[]) {
    this.pinoLogger.debug(message as string, ...optionalParams);
  }

  verbose(message: unknown, ...optionalParams: unknown[]) {
    this.pinoLogger.trace(message as string, ...optionalParams);
  }
}
