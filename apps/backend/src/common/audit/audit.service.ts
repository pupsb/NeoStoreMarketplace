import { Injectable } from '@nestjs/common';
import { LoggerService } from '@common/logger';

@Injectable()
export class AuditService {
  constructor(private readonly logger: LoggerService) {}

  record(event: string, details: Record<string, unknown>) {
    this.logger.log(`[AUDIT] Event: ${event} | Details: ${JSON.stringify(details)}`);
  }

  recordSecurityEvent(event: string, details: Record<string, unknown>) {
    this.logger.warn(`[AUDIT SECURITY] Event: ${event} | Details: ${JSON.stringify(details)}`);
  }

  recordBusinessEvent(event: string, details: Record<string, unknown>) {
    this.logger.log(`[AUDIT BUSINESS] Event: ${event} | Details: ${JSON.stringify(details)}`);
  }
}
