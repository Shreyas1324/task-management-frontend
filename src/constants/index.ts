// API base URL - matches Postman collection base_url variable
export const API_BASE_URL = 'http://localhost:3000/api';

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'tm_access_token',
  REFRESH_TOKEN: 'tm_refresh_token',
  USER: 'tm_user',
} as const;

// Task filter options
export const TASK_FILTERS = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending',
} as const;

export type TaskFilter = (typeof TASK_FILTERS)[keyof typeof TASK_FILTERS];

// Pagination defaults
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
