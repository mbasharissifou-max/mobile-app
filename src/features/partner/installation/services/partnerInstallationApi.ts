// The partner's own installation: GET/PATCH /partner/installations/mine,
// POST /partner/installations/mine/offices.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiMyInstallation {
  id: string;
  name: string;
  city?: string | null;
  branch: string;
  address?: string | null;
  gpsCoordinates?: string | null;
  gateDelayMinutes?: number | null;
  baseType?: string | null;
  hoursFrom?: string | null;
  hoursTo?: string | null;
  emergencyNumber?: string | null;
  website?: string | null;
  notes?: string | null;
  offices?: { officeKey: string; phone?: string | null; building?: string | null }[];
}

export const partnerInstallationApi = createApi({
  reducerPath: 'partnerInstallationApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['MyInstallation'],
  endpoints: (builder) => ({
    getMyInstallation: builder.query<ApiMyInstallation, void>({
      query: () => ({ url: '/partner/installations/mine', method: 'GET' }),
      providesTags: ['MyInstallation'],
    }),
    updateMyInstallation: builder.mutation<unknown, Partial<Omit<ApiMyInstallation, 'id' | 'offices'>>>({
      query: (body) => ({ url: '/partner/installations/mine', method: 'PATCH', body }),
      invalidatesTags: ['MyInstallation'],
    }),
    upsertMyOffice: builder.mutation<unknown, { officeKey: string; phone?: string; building?: string }>({
      query: (body) => ({ url: '/partner/installations/mine/offices', method: 'POST', body }),
      invalidatesTags: ['MyInstallation'],
    }),
  }),
});

export const {
  useGetMyInstallationQuery,
  useUpdateMyInstallationMutation,
  useUpsertMyOfficeMutation,
} = partnerInstallationApi;
