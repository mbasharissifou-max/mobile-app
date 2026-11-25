// Military installations (public). Used by the destination / current-base
// pickers and to turn the saved destination id into a name.
// GET /installations?search=...  and  GET /installations/:id

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';

export interface ApiInstallation {
  id: string;
  name: string;
  city: string;
  branch?: string | null;
  /** "lat,lng" */
  gpsCoordinates?: string | null;
}

interface ApiPage<T> {
  items: T[];
  total: number;
}

export const installationsApi = createApi({
  reducerPath: 'installationsApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    searchInstallations: builder.query<ApiPage<ApiInstallation>, { search?: string } | void>({
      query: (args) => ({
        url: '/installations',
        method: 'GET',
        params: { pageSize: 50, ...(args && args.search?.trim() ? { search: args.search.trim() } : {}) },
      }),
    }),
    getInstallation: builder.query<ApiInstallation, string>({
      query: (id) => ({ url: `/installations/${id}`, method: 'GET' }),
    }),
  }),
});

export const { useSearchInstallationsQuery, useGetInstallationQuery } = installationsApi;
