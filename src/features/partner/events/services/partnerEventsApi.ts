// Partner events: GET/POST /partner/events, GET/PATCH/DELETE /partner/events/:id,
// PATCH /partner/events/:id/publish | unpublish.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiPartnerEvent {
  id: string;
  title: string;
  type: 'event' | 'announcement';
  status: 'draft' | 'published';
  startsAt: string;
  endsAt?: string | null;
  location?: string | null;
  description?: string | null;
  attendees?: {
    id: string;
    status: 'confirmed' | 'pending' | 'cancelled';
    user?: { name: string } | null;
  }[];
}

export interface SaveEventPayload {
  title: string;
  type: 'event' | 'announcement';
  startsAt: string;
  endsAt?: string;
  location?: string;
  description?: string;
}

export const partnerEventsApi = createApi({
  reducerPath: 'partnerEventsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PartnerEvents'],
  endpoints: (builder) => ({
    listPartnerEvents: builder.query<{ items: ApiPartnerEvent[] }, void>({
      query: () => ({ url: '/partner/events', method: 'GET', params: { pageSize: 100 } }),
      providesTags: ['PartnerEvents'],
    }),
    getPartnerEvent: builder.query<ApiPartnerEvent, string>({
      query: (id) => ({ url: `/partner/events/${id}`, method: 'GET' }),
      providesTags: ['PartnerEvents'],
    }),
    createPartnerEvent: builder.mutation<ApiPartnerEvent, SaveEventPayload>({
      query: (body) => ({ url: '/partner/events', method: 'POST', body }),
      invalidatesTags: ['PartnerEvents'],
    }),
    updatePartnerEvent: builder.mutation<ApiPartnerEvent, { id: string; body: Partial<SaveEventPayload> }>({
      query: ({ id, body }) => ({ url: `/partner/events/${id}`, method: 'PATCH', body }),
      invalidatesTags: ['PartnerEvents'],
    }),
    publishPartnerEvent: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/partner/events/${id}/publish`, method: 'PATCH' }),
      invalidatesTags: ['PartnerEvents'],
    }),
    unpublishPartnerEvent: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/partner/events/${id}/unpublish`, method: 'PATCH' }),
      invalidatesTags: ['PartnerEvents'],
    }),
    deletePartnerEvent: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/partner/events/${id}`, method: 'DELETE' }),
      invalidatesTags: ['PartnerEvents'],
    }),
  }),
});

export const {
  useListPartnerEventsQuery,
  useGetPartnerEventQuery,
  useCreatePartnerEventMutation,
  useUpdatePartnerEventMutation,
  usePublishPartnerEventMutation,
  useUnpublishPartnerEventMutation,
  useDeletePartnerEventMutation,
} = partnerEventsApi;
