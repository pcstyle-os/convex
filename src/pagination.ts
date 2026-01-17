/**
 * Pagination result structure
 */
export interface PaginatedResult<T> {
  items: T[];
  cursor: string | null;
  hasMore: boolean;
}

/**
 * Pagination options
 */
export interface PaginationOptions {
  cursor?: string | null;
  limit?: number;
}

/** Default pagination limit */
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

/**
 * Normalize pagination options with defaults and limits
 */
export function normalizePagination(options?: PaginationOptions): {
  cursor: string | null;
  limit: number;
} {
  const limit = Math.min(
    Math.max(options?.limit ?? DEFAULT_PAGE_SIZE, 1),
    MAX_PAGE_SIZE
  );

  return {
    cursor: options?.cursor ?? null,
    limit,
  };
}

/**
 * Create pagination result
 */
export function createPaginatedResult<T>(
  items: T[],
  cursor: string | null,
  hasMore: boolean
): PaginatedResult<T> {
  return { items, cursor, hasMore };
}
