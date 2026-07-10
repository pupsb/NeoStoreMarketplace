export const GAME_MODEL = 'GAME_MODEL';

export enum GameStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  COMING_SOON = 'COMING_SOON',
  ARCHIVED = 'ARCHIVED',
}

export enum GamePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  PC = 'PC',
  PLAYSTATION = 'PLAYSTATION',
  XBOX = 'XBOX',
  NINTENDO = 'NINTENDO',
  CROSS_PLATFORM = 'CROSS_PLATFORM',
}

export const SORTABLE_FIELDS = ['name', 'slug', 'sortOrder', 'createdAt', 'updatedAt'] as const;
export type SortableField = (typeof SORTABLE_FIELDS)[number];
