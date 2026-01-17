import { throwUnauthorized } from "./errors";

/**
 * User identity from Convex auth
 */
export interface UserIdentity {
  subject: string;
  tokenIdentifier: string;
  name?: string;
  email?: string;
  pictureUrl?: string;
}

/**
 * Context with optional user identity
 */
export interface AuthContext {
  auth: {
    getUserIdentity(): Promise<UserIdentity | null>;
  };
}

/**
 * Require authentication and return user identity
 * Throws UNAUTHORIZED error if not authenticated
 */
export async function requireAuth(ctx: AuthContext): Promise<UserIdentity> {
  const identity = await ctx.auth.getUserIdentity();

  if (!identity) {
    throwUnauthorized();
  }

  return identity;
}

/**
 * Get optional user identity (doesn't throw)
 */
export async function getOptionalAuth(
  ctx: AuthContext
): Promise<UserIdentity | null> {
  return ctx.auth.getUserIdentity();
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(ctx: AuthContext): Promise<boolean> {
  const identity = await ctx.auth.getUserIdentity();
  return identity !== null;
}
