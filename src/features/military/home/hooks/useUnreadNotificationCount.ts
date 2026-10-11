// src/features/military/home/hooks/useUnreadNotificationCount.ts
//
// STEP 6: standalone hook for GreetingHeader's notification bell dot,
// same pattern as the other five. Only reads the count — marking
// notifications read happens on the actual Notifications screen, not
// from the Home tab.

import { useGetUnreadNotificationCountQuery } from '../services/homeApi';

export function useUnreadNotificationCount() {
  const { data, isLoading, error, refetch } = useGetUnreadNotificationCountQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });

  return {
    unreadCount: data ?? 0,
    loading: isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load notifications.')
      : null,
    refetch,
  };
}