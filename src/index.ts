/**
 * @pcstyle/convex
 * Shared Convex utilities for PCSTYLE applications
 */

// Auth
export { requireAuth, getOptionalAuth, isAuthenticated } from "./auth";
export type { UserIdentity, AuthContext } from "./auth";

// Errors
export {
  ErrorCode,
  createError,
  throwUnauthorized,
  throwForbidden,
  throwNotFound,
  throwValidation,
} from "./errors";
export type { ErrorCodeType } from "./errors";

// Type Guards
export {
  isString,
  isNumber,
  isBoolean,
  isObject,
  isArray,
  isNonEmptyString,
  isPositiveNumber,
  isEmail,
  assert,
  assertDefined,
} from "./typeGuards";

// Pagination
export {
  normalizePagination,
  createPaginatedResult,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
} from "./pagination";
export type { PaginatedResult, PaginationOptions } from "./pagination";
