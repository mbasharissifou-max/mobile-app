// Utility providers + the signed-in user's connections.
// GET /utility-providers, GET /utility-providers/connections/mine,
// POST /utility-providers/connections { providerId, status }.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiUtilityProvider {
  id: string;
  name: string;
  displayName: string;
  type: string;
  status: string;
  coverageArea?: string | null;
  /** US state codes served; empty or missing = every state. */
  states?: string[] | null;
  militaryDiscount?: string | null;
  rating?: number | string | null;
  reviewCount?: number | null;
  website?: string | null;
  phone?: string | null;
  activationTime?: string | null;
}

export interface ApiUtilityConnection {
  id: string;
  providerId: string;
  status: 'connected' | 'pending' | 'not_connected';
  connectedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  provider?: ApiUtilityProvider | null;
}

export const utilityApi = createApi({
  reducerPath: 'utilityApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['UtilityConnections'],
  endpoints: (builder) => ({
    listUtilityProviders: builder.query<{ items: ApiUtilityProvider[] }, void>({
      query: () => ({ url: '/utility-providers', method: 'GET', params: { pageSize: 100 } }),
    }),
    getMyUtilityConnections: builder.query<ApiUtilityConnection[], void>({
      query: () => ({ url: '/utility-providers/connections/mine', method: 'GET' }),
      providesTags: ['UtilityConnections'],
    }),
    connectUtilityProvider: builder.mutation<unknown, { providerId: string; status?: string }>({
      query: ({ providerId, status }) => ({
        url: '/utility-providers/connections',
        method: 'POST',
        body: { providerId, status: status ?? 'connected' },
      }),
      invalidatesTags: ['UtilityConnections'],
    }),
  }),
});

export const {
  useListUtilityProvidersQuery,
  useGetMyUtilityConnectionsQuery,
  useConnectUtilityProviderMutation,
} = utilityApi;
