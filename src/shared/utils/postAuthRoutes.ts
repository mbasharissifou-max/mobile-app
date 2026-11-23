// src/shared/utils/postAuthRoute.ts
import { User } from '../../types';
import { UserRole } from '../../constants/enums';
import { ROUTES } from '../../constants/routes';

/**
 * Single source of truth for "given this authenticated user, where should
 * they land?"
 *
 * Used by BOTH app/index.tsx (cold start / splash screen) and
 * app/_layout.tsx (AuthGuard, which reacts to nav changes while already
 * inside the app). Do NOT re-inline this logic in either place — keeping
 * it duplicated is exactly how a user with no role, or an incomplete
 * profile, previously slipped straight into a home tab.
 */
export function getPostAuthRoute(user: User | null | undefined): string {
  if (!user?.role) {
    return ROUTES.AUTH.ROLE_SELECTION;
  }

  if (!user.profileCompletedAt) {
    switch (user.role) {
      case UserRole.LANDLORD:
        return ROUTES.AUTH.LANDLORD_VERIFICATION;
      case UserRole.SERVICE_PROVIDER:
        return ROUTES.AUTH.SERVICE_PROVIDER_SETUP;
      case UserRole.PARTNER:
        return ROUTES.AUTH.PARTNER_SETUP;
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
    case UserRole.PARTNER:
      return ROUTES.PARTNER.HOME;
    case UserRole.MILITARY:
      return ROUTES.MILITARY.HOME;
    default:
      return ROUTES.AUTH.ROLE_SELECTION;
  }
}