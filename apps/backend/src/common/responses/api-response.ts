export class ApiResponse<T> {
  readonly success: boolean = true;
  readonly timestamp: string = new Date().toISOString();

  constructor(
    readonly data: T,
    readonly meta?: Record<string, unknown>,
  ) {}
}
