import { ApiResponse } from './api-response';

export class PaginationResponse<T> extends ApiResponse<T[]> {
  constructor(
    data: T[],
    meta: {
      readonly total: number;
      readonly limit: number;
      readonly offset: number;
      readonly [key: string]: unknown;
    },
  ) {
    super(data, meta);
  }
}
