// src/features/military/home/hooks/useFeaturedProperties.ts
//
// STEP 4: standalone hook for FeaturedProperties, same pattern as the
// PCS hooks. Unlike those, this one combines TWO endpoints (the property
// list + the user's saved ids) so the heart icon renders its correct
// initial state on first paint, plus the save-toggle action itself.
// STEP 7: distance now computed from the user's PCS destination
// (militaryProfile.destinationLatitude/Longitude, GET /users/me) instead
// of always showing "—".

import { useCallback, useMemo } from 'react';
import { useAuth } from '../../../../shared/context/AuthContext';
import {
  useGetFeaturedPropertiesQuery,
  useGetSavedPropertyIdsQuery,
  useTogglePropertySaveMutation,
} from '../services/homeApi';
import { mapProperty } from '../utils/mappers';
import { useDestination } from '../../destination/useDestination';

export function useFeaturedProperties() {
  const { user } = useAuth();
  // "Homes near your destination": the newest listings in the destination city
  // (or the newest overall when no destination is set).
  const destination = useDestination();
  const propertiesQuery = useGetFeaturedPropertiesQuery(
    { page: 1, pageSize: 6, ...(destination.city ? { city: destination.city } : {}) },
    { skip: destination.loading },
  );
  const savedQuery = useGetSavedPropertyIdsQuery();
  const [togglePropertySave] = useTogglePropertySaveMutation();

  const properties = useMemo(() => {
    const items = propertiesQuery.data?.items ?? [];
    const savedIds = new Set(savedQuery.data ?? []);
    const origin = {
      lat: user?.militaryProfile?.destinationLatitude,
      lng: user?.militaryProfile?.destinationLongitude,
    };
    return items.map((property) => mapProperty(property, savedIds, origin));
  }, [propertiesQuery.data, savedQuery.data, user?.militaryProfile]);

  const toggleSave = useCallback(
    (propertyId: string) => {
      // Fire-and-forget: the mutation patches the saved-ids cache
      // optimistically (see homeApi.ts) and rolls back on failure.
      void togglePropertySave(propertyId);
    },
    [togglePropertySave],
  );

  return {
    properties,
    toggleSave,
    // Only the property list drives the skeleton — a slow saved-ids call
    // shouldn't block the whole carousel from rendering; hearts would
    // just briefly show as unsaved and settle once that query resolves.
    loading: propertiesQuery.isLoading || destination.loading,
    destinationLabel: destination.hasDestination ? destination.label : null,
    error: propertiesQuery.error
      ? ((propertiesQuery.error as { message?: string }).message ?? 'Could not load properties.')
      : null,
    refetch: propertiesQuery.refetch,
  };
}