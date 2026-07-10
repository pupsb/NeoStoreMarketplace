import { Module, Global } from '@nestjs/common';
import { LoggerModule } from '@common/logger';
import { AuditService } from './audit.service';

@Global()
@Module({
  imports: [LoggerModule],
  providers: [AuditService],
  exports: [AuditService],
})
export class AuditModule {}
