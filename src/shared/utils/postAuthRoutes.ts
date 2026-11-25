// src/shared/utils/postAuthRoute.ts
import { User } from '../../types';
import { UserRole } from '../../constants/enums';
import { ROUTES } from '../../constants/routes';

/** Shown when an account's role no longer exists in the app (e.g. the retired base partner role). */
export const UNSUPPORTED_ROLE_TITLE = 'Account not supported';
export const UNSUPPORTED_ROLE_MESSAGE =
  'This account type is no longer supported. Please contact support.';

const SUPPORTED_ROLES: readonly string[] = Object.values(UserRole);

/**
 * True when the role is one the app can route to, or when no role is chosen
 * yet (that user still goes to role selection). False for anything else,
 * e.g. an old 'base_partner' account or a cached user from an older build.
 */
export function isSupportedRole(role: string | null | undefined): boolean {
  return !role || SUPPORTED_ROLES.includes(role);
}

/**
 * Single source of truth for "given this authenticated user, where should
 * they land?"
 *
 * Used by app/index.tsx (cold start / splash screen), app/_layout.tsx
 * (AuthGuard, which reacts to nav changes while already inside the app) and
 * useLogin. Do NOT re-inline this logic elsewhere — keeping it duplicated is
 * exactly how a user with no role, or an incomplete profile, previously
 * slipped straight into a home tab.
 *
 * An unsupported role returns the login screen; AuthContext signs that user
 * out, so they never reach a route that doesn't exist.
 */
export function getPostAuthRoute(user: User | null | undefined): string {
  if (!user?.role) {
    return ROUTES.AUTH.ROLE_SELECTION;
  }
  if (!isSupportedRole(user.role)) {
    return ROUTES.AUTH.LOGIN;
  }

  if (!user.profileCompletedAt) {
    switch (user.role) {
      case UserRole.LANDLORD:
        return ROUTES.AUTH.LANDLORD_VERIFICATION;
      case UserRole.SERVICE_PROVIDER:
        return ROUTES.AUTH.SERVICE_PROVIDER_SETUP;
      case UserRole.MILITARY:
        return ROUTES.AUTH.LOCATION_INFO;
      default:
        return ROUTES.AUTH.ROLE_SELECTION;
    }
  }

  switch (user.role) {
    case UserRole.LANDLORD:
      return ROUTES.LANDLORD.HOME;
    case UserRole.SERVICE_PROVIDER:
      return ROUTES.SERVICE_PROVIDER.HOME;
    case UserRole.MILITARY:
      return ROUTES.MILITARY.HOME;
    default:
      return ROUTES.AUTH.ROLE_SELECTION;
  }
}
