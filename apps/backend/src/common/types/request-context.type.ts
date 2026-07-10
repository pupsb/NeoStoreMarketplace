export type RequestContextType = {
  readonly requestId: string;
  readonly timestamp: string;
  readonly ip: string;
  readonly userAgent?: string;
};
