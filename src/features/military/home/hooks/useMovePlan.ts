// src/features/military/home/hooks/useMovePlan.ts
//
// STEP 1: standalone hook for MovePlanCard only. Deliberately NOT merged
// into useDashboard yet — that merge happens once every section has been
// integrated and verified individually, per the plan in chat.

import { useMemo } from 'react';
import { useGetPcsDashboardQuery } from '../services/homeApi';
import { mapMovePlan } from '../utils/mappers';

export function useMovePlan() {
  const { data, isLoading, error, refetch } = useGetPcsDashboardQuery();

  const movePlan = useMemo(() => mapMovePlan(data), [data]);

  return {
    movePlan,
    loading: isLoading,
    error: error ? ((error as { message?: string }).message ?? 'Could not load your move.') : null,
    refetch,
  };
}