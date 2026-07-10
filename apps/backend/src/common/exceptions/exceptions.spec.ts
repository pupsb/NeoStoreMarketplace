import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
  UnauthorizedException,
  ValidationException,
} from './index';
import { HttpStatus } from '@nestjs/common';

describe('Exceptions Hierarchy', () => {
  it('should instantiate BadRequestException with proper status and code', () => {
    const exc = new BadRequestException('Bad input', { field: 'name' });
    expect(exc.getStatus()).toBe(HttpStatus.BAD_REQUEST);
    expect(exc.errorCode).toBe('BAD_REQUEST');
    expect(exc.message).toBe('Bad input');
    expect(exc.details).toEqual({ field: 'name' });
  });

  it('should instantiate ConflictException with proper status and code', () => {
    const exc = new ConflictException('Conflict event');
    expect(exc.getStatus()).toBe(HttpStatus.CONFLICT);
    expect(exc.errorCode).toBe('CONFLICT');
    expect(exc.message).toBe('Conflict event');
  });

  it('should instantiate ForbiddenException with proper status and code', () => {
    const exc = new ForbiddenException('No entry');
    expect(exc.getStatus()).toBe(HttpStatus.FORBIDDEN);
    expect(exc.errorCode).toBe('FORBIDDEN');
    expect(exc.message).toBe('No entry');
  });

  it('should instantiate NotFoundException with proper status and code', () => {
    const exc = new NotFoundException('Not found resource');
    expect(exc.getStatus()).toBe(HttpStatus.NOT_FOUND);
    expect(exc.errorCode).toBe('NOT_FOUND');
    expect(exc.message).toBe('Not found resource');
  });

  it('should instantiate UnauthorizedException with proper status and code', () => {
    const exc = new UnauthorizedException('No token');
    expect(exc.getStatus()).toBe(HttpStatus.UNAUTHORIZED);
    expect(exc.errorCode).toBe('UNAUTHORIZED');
    expect(exc.message).toBe('No token');
  });

  it('should instantiate ValidationException with proper status and code', () => {
    const exc = new ValidationException([{ field: 'email', message: 'invalid email' }]);
    expect(exc.getStatus()).toBe(HttpStatus.UNPROCESSABLE_ENTITY);
    expect(exc.errorCode).toBe('VALIDATION_ERROR');
    expect(exc.message).toBe('Validation Failed');
    expect(exc.details).toEqual([{ field: 'email', message: 'invalid email' }]);
  });
});
