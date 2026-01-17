import { ConvexError } from "convex/values";

/** Standard error codes for API responses */
export const ErrorCode = {
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  RATE_LIMITED: "RATE_LIMITED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ErrorCodeType = (typeof ErrorCode)[keyof typeof ErrorCode];

/**
 * Create a typed Convex error with standard structure
 */
export function createError(
  code: ErrorCodeType,
  message: string,
  data?: Record<string, string | number | boolean>
): ConvexError<string> {
  const payload = JSON.stringify({ code, message, ...(data && { data }) });
  return new ConvexError(payload);
}

/**
 * Throw an unauthorized error
 */
export function throwUnauthorized(message = "Authentication required"): never {
  throw createError(ErrorCode.UNAUTHORIZED, message);
}

/**
 * Throw a forbidden error
 */
export function throwForbidden(message = "Access denied"): never {
  throw createError(ErrorCode.FORBIDDEN, message);
}

/**
 * Throw a not found error
 */
export function throwNotFound(resource = "Resource"): never {
  throw createError(ErrorCode.NOT_FOUND, `${resource} not found`);
}

/**
 * Throw a validation error
 */
export function throwValidation(message: string, field?: string): never {
  throw createError(ErrorCode.VALIDATION_ERROR, message, field ? { field } : undefined);
}
