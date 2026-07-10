export const CATEGORY_MODEL = 'CATEGORY_MODEL';
export const CATEGORY_SCHEMA_NAME = 'Category';

export enum CategoryStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export const SORTABLE_FIELDS = ['name', 'slug', 'sortOrder', 'createdAt', 'updatedAt'] as const;
export type SortableField = (typeof SORTABLE_FIELDS)[number];
