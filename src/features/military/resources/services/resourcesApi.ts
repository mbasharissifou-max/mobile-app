// Real resources (schools, hospitals, hotels, childcare, storage, emergency)
// managed by admins in the dashboard. GET /installations/resources is public.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiResource {
  id: string;
  category?: string | null;
  name: string;
  description?: string | null;
  address?: string | null;
  phone?: string | null;
  website?: string | null;
  hours?: string | null;
  lat?: number | string | null;
  lng?: number | string | null;
}

interface ApiPage<T> {
  items: T[];
  total: number;
}

export const resourcesApi = createApi({
  reducerPath: 'resourcesApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Resources'],
  endpoints: (builder) => ({
    listResources: builder.query<ApiPage<ApiResource>, void>({
      query: () => ({ url: '/installations/resources', method: 'GET', params: { pageSize: 100 } }),
      providesTags: ['Resources'],
    }),
    getResource: builder.query<ApiResource, string>({
      query: (id) => ({ url: `/installations/resources/${id}`, method: 'GET' }),
    }),
  }),
});

export const { useListResourcesQuery, useGetResourceQuery } = resourcesApi;
