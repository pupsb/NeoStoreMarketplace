import { HttpStatus } from '@nestjs/common';
import { AppException } from './app.exception';

export class ConflictException extends AppException {
  constructor(message: string = 'Conflict', details?: unknown) {
    super(message, HttpStatus.CONFLICT, 'CONFLICT', details);
  }
}
