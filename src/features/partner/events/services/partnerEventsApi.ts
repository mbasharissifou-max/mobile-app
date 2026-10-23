// Partner events: GET/POST /partner/events, GET/PATCH/DELETE /partner/events/:id,
// PATCH /partner/events/:id/publish | unpublish, POST /uploads/event-cover.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';
import { uploadImageRequest } from '../../../../shared/utils/uploadImage';

export interface ApiPartnerEvent {
  id: string;
  title: string;
  type: 'event' | 'announcement';
  status: 'draft' | 'published';
  startsAt: string;
  endsAt?: string | null;
  location?: string | null;
  description?: string | null;
  maxParticipants?: number | null;
  coverImageUrl?: string | null;
  attendees?: {
    id: string;
    status: 'confirmed' | 'pending' | 'cancelled';
    user?: { id?: string; name: string; avatarUrl?: string | null } | null;
  }[];
}

export interface SaveEventPayload {
  title: string;
  type: 'event' | 'announcement';
  startsAt: string;
  /** null clears the value on an update. */
  endsAt?: string | null;
  location?: string;
  description?: string;
  maxParticipants?: number | null;
  coverImageUrl?: string | null;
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
    uploadEventCover: builder.mutation<{ url: string }, { uri: string }>({
      async queryFn({ uri }, _api, _extra, baseQuery) {
        return uploadImageRequest<{ url: string }>('/uploads/event-cover', uri, baseQuery as never, 'event-cover') as never;
      },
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
  useUploadEventCoverMutation,
} = partnerEventsApi;
