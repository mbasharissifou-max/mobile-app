// src/features/military/properties/hooks/usePropertyNearby.ts
// Real places around a listing (schools, hospitals, childcare, emergency services).
import { useMemo } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { useGetNearbyPlacesQuery, type ApiNearbyPlace } from '../../resources/services/nearbyPlacesApi';
import type { NearbyResource } from '../types/property.types';

const toTiles = (items: ApiNearbyPlace[] | undefined, emoji: string, type: string, take: number): NearbyResource[] =>
  (items ?? []).slice(0, take).map((p) => ({
    emoji,
    name: p.name,
    type,
    distanceMi: p.distanceMi,
    rating: p.rating ?? 0,
    lat: p.lat,
    lng: p.lng,
  }));

export function usePropertyNearby(lat?: number | null, lng?: number | null): NearbyResource[] {
  const ok = typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng);
  const args = (category: string) =>
    ok ? { lat: lat as number, lng: lng as number, category, radiusMiles: 5, limit: 4 } : skipToken;

  const schools = useGetNearbyPlacesQuery(args('schools'));
  const hospitals = useGetNearbyPlacesQuery(args('hospitals'));
  const childcare = useGetNearbyPlacesQuery(args('childcare'));
  const emergency = useGetNearbyPlacesQuery(args('emergency'));

  return useMemo(
    () => [
      ...toTiles(schools.data?.items, '🏫', 'School', 3),
      ...toTiles(hospitals.data?.items, '🏥', 'Hospital', 2),
      ...toTiles(childcare.data?.items, '👶', 'Childcare', 2),
      ...toTiles(emergency.data?.items, '🚨', 'Emergency', 2),
    ],
    [schools.data, hospitals.data, childcare.data, emergency.data],
  );
}
