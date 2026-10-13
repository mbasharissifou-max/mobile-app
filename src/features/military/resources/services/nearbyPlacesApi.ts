// Places near a point (schools, hospitals, ...): GET /places/nearby
// Injected into resourcesApi so no store changes are needed.
import { resourcesApi } from './resourcesApi';

export interface ApiNearbyPlace {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string | null;
  website: string | null;
  hours: string | null;
  lat: number;
  lng: number;
  distanceMi: number;
  rating: number | null;
}

export interface NearbyArgs {
  lat: number;
  lng: number;
  category: string;
  radiusMiles?: number;
  limit?: number;
}

export const nearbyPlacesApi = resourcesApi.injectEndpoints({
  endpoints: (builder) => ({
    getNearbyPlaces: builder.query<{ items: ApiNearbyPlace[]; provider: string }, NearbyArgs>({
      query: (params) => ({ url: '/places/nearby', method: 'GET', params }),
      keepUnusedDataFor: 600,
    }),
  }),
});

export const { useGetNearbyPlacesQuery } = nearbyPlacesApi;
