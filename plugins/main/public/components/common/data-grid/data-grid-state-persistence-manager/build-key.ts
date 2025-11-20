const SOM_DATA_GRID_COLUMNS_PREFIX = 'wz-data-grid-state';

export const buildKey = (moduleId: string) =>
  `${SOM_DATA_GRID_COLUMNS_PREFIX}-${moduleId}`;
