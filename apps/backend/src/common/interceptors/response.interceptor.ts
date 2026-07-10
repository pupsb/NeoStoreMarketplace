import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse, PaginationResponse } from '../responses';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, unknown> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data) => {
        // Skip wrapping if data is a streamable file, buffer, or raw stream
        if (
          data instanceof StreamableFile ||
          Buffer.isBuffer(data) ||
          (data && typeof (data as { pipe?: unknown }).pipe === 'function')
        ) {
          return data;
        }

        // Skip wrapping if data is already wrapped in ApiResponse or PaginationResponse
        if (data && typeof data === 'object' && 'success' in data && 'timestamp' in data) {
          return data;
        }

        // Skip wrapping and convert to PaginationResponse if data contains 'data' and 'meta' properties
        if (data && typeof data === 'object' && 'data' in data && 'meta' in data) {
          const responseObj = data as {
            readonly data: unknown[];
            readonly meta: Record<string, unknown>;
          };
          return new PaginationResponse(
            responseObj.data,
            responseObj.meta as {
              readonly total: number;
              readonly limit: number;
              readonly offset: number;
            },
          );
        }

        return new ApiResponse(data === undefined ? null : data);
      }),
    );
  }
}
