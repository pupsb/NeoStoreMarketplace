import { Injectable, CanActivate, ExecutionContext, NotImplementedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    // AuthGuard placeholder for Sprint 2C.
    // Full authentication checks (JWT decoding, database validation, passport resolution)
    // will be integrated in Sprint 3.
    throw new NotImplementedException(
      'Authentication logic is not implemented yet. This endpoint requires authentication which will be configured in Sprint 3.',
    );
  }
}
