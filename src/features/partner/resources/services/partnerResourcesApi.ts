// Partner resources: GET /partner/resources, PATCH/DELETE /partner/resources/:id,
// POST /partner/installations/mine/resources (needs the partner's installation).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiPartnerResource {
  id: string;
  category?: string | null;
  name: string;
  description?: string | null;
  address?: string | null;
  phone?: string | null;
  website?: string | null;
  hours?: string | null;
  isPublished: boolean;
  viewCount?: number;
  createdAt: string;
}

export interface SaveResourcePayload {
  category?: string;
  name?: string;
  description?: string;
  address?: string;
  phone?: string;
  website?: string;
  hours?: string;
  isPublished?: boolean;
}

export const partnerResourcesApi = createApi({
  reducerPath: 'partnerResourcesApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PartnerResources'],
  endpoints: (builder) => ({
    listPartnerResources: builder.query<{ items: ApiPartnerResource[] }, void>({
      query: () => ({ url: '/partner/resources', method: 'GET', params: { pageSize: 100 } }),
      // The backend returns a plain list here (other lists are paged).
      transformResponse: (response: ApiPartnerResource[] | { items: ApiPartnerResource[] }) =>
        Array.isArray(response) ? { items: response } : response,
      providesTags: ['PartnerResources'],
    }),
    createPartnerResource: builder.mutation<ApiPartnerResource, SaveResourcePayload>({
      query: (body) => ({ url: '/partner/installations/mine/resources', method: 'POST', body }),
      invalidatesTags: ['PartnerResources'],
    }),
    updatePartnerResource: builder.mutation<ApiPartnerResource, { id: string; body: SaveResourcePayload }>({
      query: ({ id, body }) => ({ url: `/partner/resources/${id}`, method: 'PATCH', body }),
      invalidatesTags: ['PartnerResources'],
    }),
    deletePartnerResource: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/partner/resources/${id}`, method: 'DELETE' }),
      invalidatesTags: ['PartnerResources'],
    }),
  }),
});

export const {
  useListPartnerResourcesQuery,
  useCreatePartnerResourceMutation,
  useUpdatePartnerResourceMutation,
  useDeletePartnerResourceMutation,
} = partnerResourcesApi;
