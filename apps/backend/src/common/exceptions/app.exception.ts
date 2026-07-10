import { HttpException, HttpStatus } from '@nestjs/common';

export abstract class AppException extends HttpException {
  protected constructor(
    message: string,
    status: HttpStatus,
    public readonly errorCode: string,
    public readonly details?: unknown,
  ) {
    super({ message, errorCode, details }, status);
  }
}
