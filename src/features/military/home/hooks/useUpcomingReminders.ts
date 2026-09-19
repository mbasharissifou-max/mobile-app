// src/features/military/home/hooks/useUpcomingReminders.ts
//
// STEP 3: standalone hook for UpcomingReminders only, same pattern as
// useMovePlan.ts and useMovingChecklist.ts.
//
// Same underlying GET /pcs/dashboard call as the other two PCS hooks —
// RTK Query dedupes it, so having all three on one screen is still a
// single network request.

import { useMemo } from 'react';
import { useGetPcsDashboardQuery } from '../services/homeApi';
import { mapReminders } from '../utils/mappers';

const REMINDERS_LIMIT = 4;

export function useUpcomingReminders() {
  const { data, isLoading, error, refetch } = useGetPcsDashboardQuery();

  const reminders = useMemo(() => mapReminders(data, REMINDERS_LIMIT), [data]);

  return {
    reminders,
    loading: isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load your reminders.')
      : null,
    refetch,
  };
}