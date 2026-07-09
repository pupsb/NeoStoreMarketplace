import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';

@Injectable()
export class HealthService extends HealthIndicator {
  async checkApp(): Promise<HealthIndicatorResult> {
    const isHealthy = true;
    return this.getStatus('app', isHealthy, { uptime: process.uptime() });
  }
}
