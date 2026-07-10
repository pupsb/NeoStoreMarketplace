import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { HealthService } from '@health/health.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private healthService: HealthService,
  ) {}

  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Check API and system components health status' })
  check() {
    return this.health.check([
      () => this.healthService.checkApp(),
      () => this.healthService.checkMongo(),
      () => this.healthService.checkRedis(),
      () => this.healthService.checkQueues(),
    ]);
  }
}
