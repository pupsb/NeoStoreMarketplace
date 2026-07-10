import { HttpStatus } from '@nestjs/common';
import { AppException } from './app.exception';

export interface ValidationErrorDetail {
  readonly field: string;
  readonly message: string;
}

export class ValidationException extends AppException {
  constructor(details: ValidationErrorDetail[]) {
    super('Validation Failed', HttpStatus.UNPROCESSABLE_ENTITY, 'VALIDATION_ERROR', details);
  }
}
