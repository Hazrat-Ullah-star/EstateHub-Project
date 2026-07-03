import { UserRole } from '@estatehub/shared';

/**
 * Returns the correct dashboard path for a given user role.
 * Used after login and for navbar links.
 */
export function getRoleDashboard(role?: UserRole | string): string {
  switch (role) {
    case UserRole.ADMIN:
      return '/admin/dashboard';
    case UserRole.AGENT:
      return '/dashboard/agent';
    case UserRole.OWNER:
      return '/dashboard/owner';
    case UserRole.BUYER:
    case UserRole.TENANT:
      return '/dashboard/buyer';
    default:
      return '/dashboard';
  }
}
