export interface ISoftDelete {
  readonly isDeleted: boolean;
  readonly deletedAt?: Date | null;
  readonly deletedBy?: string | null;
}
