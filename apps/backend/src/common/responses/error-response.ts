export class ErrorResponse {
  readonly success: boolean = false;
  readonly timestamp: string = new Date().toISOString();

  constructor(
    readonly error: {
      readonly code: string;
      readonly message: string;
      readonly details?: unknown;
    },
  ) {}
}
