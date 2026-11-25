import { useState, useMemo, useCallback } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import type { Resource, ResourceCategory } from '../types/resource.types';
import { useListResourcesQuery, type ApiResource } from '../services/resourcesApi';
import { useGetNearbyPlacesQuery, type ApiNearbyPlace } from '../services/nearbyPlacesApi';
import { useCurrentLocation } from '@/features/location/useCurrentLocation';
import { useDestination } from '../../destination/useDestination';

const CATEGORIES: ResourceCategory[] = ['schools', 'hospitals', 'hotels', 'childcare', 'storage', 'emergency'];
const LABELS: Record<ResourceCategory, string> = {
  schools: 'School',
  hospitals: 'Hospital',
  hotels: 'Hotel',
  childcare: 'Childcare',
  storage: 'Storage',
  emergency: 'Emergency service',
};

function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 3958.8;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function mapResource(r: ApiResource, from?: { lat: number; lng: number } | null): Resource {
  const category = CATEGORIES.includes(r.category as ResourceCategory)
    ? (r.category as ResourceCategory)
    : 'emergency';
  const lat = Number(r.lat) || 0;
  const lng = Number(r.lng) || 0;
  // Distance from the phone when we know both ends; 0 shows "National" on the card.
  const distance =
    from && lat && lng ? Math.round(haversineMiles(from.lat, from.lng, lat, lng) * 10) / 10 : 0;
  return {
    id: r.id,
    name: r.name,
    category,
    address: r.address ?? '',
    phone: r.phone ?? '',
    website: r.website ?? undefined,
    hours: r.hours ?? '',
    distance,
    lat,
    lng,
    description: r.description ?? '',
  };
}

function mapNearby(p: ApiNearbyPlace, category: ResourceCategory): Resource {
  return {
    id: p.id,
    name: p.name,
    category,
    address: p.address ?? '',
    phone: p.phone ?? '',
    website: p.website ?? undefined,
    hours: p.hours ?? '',
    // never 0, so the card shows a distance instead of "National"
    distance: Math.max(p.distanceMi, 0.1),
    lat: p.lat,
    lng: p.lng,
    description: `${LABELS[category]} near you`,
    rating: p.rating ?? undefined,
  };
}

export function useResources() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>('schools');
  const [searchQuery, setSearchQuery] = useState('');
  const { data, refetch: refetchResources } = useListResourcesQuery();
  // Destination-first: search around where the family is moving to, not where
  // the phone is now. Falls back to the phone's location when no destination
  // is set (or the user chooses "use my location").
  const destination = useDestination();
  const [useMyLocation, setUseMyLocation] = useState(false);
  const hasDestCoords = destination.lat != null && destination.lng != null;
  const useDestinationCoords = hasDestCoords && !useMyLocation;
  const phone = useCurrentLocation(!destination.loading && !useDestinationCoords);
  const coords =
    useDestinationCoords && destination.lat != null && destination.lng != null
      ? { lat: destination.lat, lng: destination.lng }
      : phone.coords;
  const locationStatus = useDestinationCoords ? ('granted' as const) : phone.status;

  const { data: nearby, isFetching: isSearchingNearby, refetch: refetchNearby } = useGetNearbyPlacesQuery(
    coords ? { lat: coords.lat, lng: coords.lng, category: activeCategory, radiusMiles: 10, limit: 15 } : skipToken,
  );

  const filteredResources = useMemo(() => {
    const posted = (data?.items ?? [])
      .filter((r) => r.category === activeCategory)
      .map((r) => mapResource(r, coords));
    const postedNames = new Set(posted.map((r) => r.name.toLowerCase()));
    const found = (nearby?.items ?? [])
      .filter((p) => !postedNames.has(p.name.toLowerCase()))
      .map((p) => mapNearby(p, activeCategory));

    let result = [...posted, ...found];
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) => r.name.toLowerCase().includes(query) || r.address.toLowerCase().includes(query),
      );
    }
    // closest first; places without a known distance ("National") after them
    return result.sort((a, b) => {
      if (a.distance > 0 && b.distance > 0) return a.distance - b.distance;
      if (a.distance > 0) return -1;
      if (b.distance > 0) return 1;
      return a.name.localeCompare(b.name);
    });
  }, [data, nearby, coords, activeCategory, searchQuery]);

  const handleCategoryChange = useCallback((category: ResourceCategory) => {
    setActiveCategory(category);
    setSearchQuery('');
  }, []);

  return {
    resources: filteredResources,
    activeCategory,
    searchQuery,
    setSearchQuery,
    handleCategoryChange,
    isSearchingNearby: isSearchingNearby || locationStatus === 'loading',
    /** Name of the place results are centred on, or null for "near you". */
    nearLabel: useDestinationCoords ? destination.label : null,
    canSwitchLocation: hasDestCoords,
    useMyLocation,
    setUseMyLocation,
    locationStatus,
    // Nearby is skipped until we have coordinates, so only refetch it when active.
    refetch: () => Promise.all([refetchResources(), coords ? refetchNearby() : undefined]),
  };
}