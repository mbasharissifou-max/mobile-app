// src/features/military/properties/hooks/usePropertyApply.ts
//
// "Apply Now" for one listing. The button opens the application form
// (app/(military)/properties/apply); the form itself submits the inquiry.
//   - hasApplied  : true once the server says this user already applied
//                   (survives leaving and re-opening the screen).
//   - isApplying  : always false here (the form owns the request); kept so
//                   the detail screen's button logic stays unchanged.
//   - checking    : the applied list hasn't arrived yet -> button disabled so
//                   an already-applied listing never flashes as "Apply Now".

import { useCallback } from 'react';
import { router } from 'expo-router';
import { useGetAppliedPropertyIdsQuery } from '../services/propertiesApi';

export function usePropertyApply(propertyId: string) {
  const { data: appliedIds, isLoading: checking } = useGetAppliedPropertyIdsQuery(undefined, {
    skip: !propertyId,
  });

  const hasApplied = Boolean(appliedIds?.includes(propertyId));

  const apply = useCallback(() => {
    if (!propertyId || hasApplied || checking) return;
    router.push({ pathname: '/(military)/properties/apply', params: { id: propertyId } } as any);
  }, [propertyId, hasApplied, checking]);

  return { hasApplied, isApplying: false, checking, apply };
}
