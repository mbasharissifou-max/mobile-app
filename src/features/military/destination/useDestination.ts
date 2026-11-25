// The family's saved destination (from GET /users/me -> militaryProfile), as
// ready-to-use filters for properties, events and nearby resources.

import { useMemo } from 'react';
import { useGetAccountQuery } from '../profile/services/profileApi';
import { useGetInstallationQuery } from './installationsApi';

/** "Colorado Springs, CO, United States of America" -> "Colorado Springs" */
export function cityName(place?: string | null): string {
  return (place ?? '').split(',')[0].trim();
}

export interface Destination {
  /** True once the profile has a destination to filter by. */
  hasDestination: boolean;
  /** Full text as picked, e.g. "Colorado Springs, CO". */
  destinationCity: string;
  /** Just the city, for server-side filters. */
  city: string;
  installationId: string | null;
  installationName: string | null;
  zip: string | null;
  lat: number | null;
  lng: number | null;
  /** Short label for banners, e.g. "Fort Carson" or "Colorado Springs". */
  label: string;
  loading: boolean;
}

export function useDestination(): Destination {
  const { data: account, isLoading } = useGetAccountQuery();
  const profile = account?.militaryProfile;
  const installationId = profile?.destinationInstallationId ?? null;
  const { data: installation } = useGetInstallationQuery(installationId ?? '', { skip: !installationId });

  return useMemo(() => {
    const destinationCity = profile?.destinationCity?.trim() ?? '';
    const city = cityName(destinationCity);
    const lat = profile?.destinationLatitude != null ? Number(profile.destinationLatitude) : null;
    const lng = profile?.destinationLongitude != null ? Number(profile.destinationLongitude) : null;
    const installationName = installation?.name ?? null;
    return {
      hasDestination: !!city || !!installationId,
      destinationCity,
      city,
      installationId,
      installationName,
      zip: profile?.destinationZip ?? null,
      lat: lat != null && Number.isFinite(lat) ? lat : null,
      lng: lng != null && Number.isFinite(lng) ? lng : null,
      label: installationName ?? (city || 'your destination'),
      loading: isLoading,
    };
  }, [profile, installation, installationId, isLoading]);
}
