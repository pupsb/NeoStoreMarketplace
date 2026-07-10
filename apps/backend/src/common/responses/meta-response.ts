export class MetaResponse {
  constructor(
    readonly total: number,
    readonly limit: number,
    readonly offset: number,
  ) {}
}
