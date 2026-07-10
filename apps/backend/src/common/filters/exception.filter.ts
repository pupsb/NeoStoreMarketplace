import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { AppException } from '../exceptions/app.exception';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const requestId = request.headers['x-request-id'] || 'unknown';

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let code = 'INTERNAL_SERVER_ERROR';
    let details: unknown = undefined;

    if (exception instanceof AppException) {
      status = exception.getStatus();
      code = exception.errorCode;
      message = exception.message;
      details = exception.details;
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'object' && res !== null) {
        const responseBody = res as Record<string, unknown>;
        details = responseBody.message || responseBody.error || undefined;
        message =
          typeof responseBody.message === 'string'
            ? responseBody.message
            : Array.isArray(responseBody.message)
              ? responseBody.message.join(', ')
              : exception.message;
        code = typeof responseBody.error === 'string' ? responseBody.error : 'HTTP_EXCEPTION';
      } else {
        message = exception.message;
      }
    } else if (exception instanceof Error) {
      const isProduction = process.env.NODE_ENV === 'production';
      message = isProduction ? 'Internal server error' : exception.message;
      code = exception.name || 'ERROR';
    }

    // Log the exception details
    this.logger.error(
      `[${requestId}] ${request.method} ${request.url} failed with status ${status}: ${message}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    response.status(status).json({
      success: false,
      timestamp: new Date().toISOString(),
      error: {
        code,
        message,
        details,
      },
    });
  }
}
