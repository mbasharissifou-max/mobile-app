// src/features/military/home/hooks/useMovingChecklist.ts
//
// STEP 2: standalone hook for MovingChecklist only, same pattern as
// useMovePlan.ts. Not merged into a combined dashboard hook yet — that
// happens once every section has been integrated individually.
//
// Reuses the SAME GET /pcs/dashboard call as useMovePlan (same RTK Query
// endpoint, same cache key) — calling both hooks on one screen does not
// trigger two network requests.

import { useMemo } from 'react';
import { useGetPcsDashboardQuery } from '../services/homeApi';
import { mapChecklist } from '../utils/mappers';

export function useMovingChecklist() {
  const { data, isLoading, error, refetch } = useGetPcsDashboardQuery();

  const checklist = useMemo(() => mapChecklist(data), [data]);

  return {
    checklist,
    loading: isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load your checklist.')
      : null,
    refetch,
  };
}