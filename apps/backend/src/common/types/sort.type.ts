export type SortOrder = 'asc' | 'desc';

export type SortOptions = {
  readonly field: string;
  readonly order: SortOrder;
};
