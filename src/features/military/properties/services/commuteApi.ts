// src/features/military/properties/services/commuteApi.ts
// Driving distance / time to the base gate, computed by the backend.
import { propertiesApi } from './propertiesApi';

export interface CommuteResult {
  propertyId: string;
  title: string;
  address: string;
  baseName: string | null;
  available: boolean;
  /** Why no commute could be computed (no gate set, no coordinates…). */
  reason?: string;
  distanceMiles: number | null;
  /** 'driving' = real route, 'straight_line' = fallback, distance only. */
  source: 'driving' | 'straight_line' | null;
  freeFlowMinutes: number | null;
  rushMinutes: number | null;
  rush: boolean;
  selectedMinutes: number | null;
  gateDelayMinutes: number | null;
  totalMinutes: number | null;
  reportingTime: string;
  leaveBy: string | null;
  disclaimer: string;
}

export const commuteApi = propertiesApi.injectEndpoints({
  endpoints: (builder) => ({
    getPropertyCommute: builder.query<CommuteResult, { propertyId: string; reportingTime: string }>({
      query: ({ propertyId, reportingTime }) => ({
        url: `/commute/property/${propertyId}`,
        method: 'GET',
        params: { reportingTime },
      }),
    }),
    getSavedCommutes: builder.query<CommuteResult[], { reportingTime: string }>({
      query: ({ reportingTime }) => ({
        url: '/commute/saved',
        method: 'GET',
        params: { reportingTime },
      }),
    }),
  }),
});

export const { useGetPropertyCommuteQuery, useGetSavedCommutesQuery } = commuteApi;
