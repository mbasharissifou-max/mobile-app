// Community events for military families:
// GET /events?upcoming=true, GET /events/:id, GET /events/rsvps/mine,
// POST /events/:id/rsvp, DELETE /events/:id/rsvp.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiCommunityEvent {
  id: string;
  title: string;
  type: 'event' | 'announcement';
  startsAt: string;
  endsAt?: string | null;
  location?: string | null;
  description?: string | null;
  maxParticipants?: number | null;
  coverImageUrl?: string | null;
  attendeeCount?: number;
}

export const militaryEventsApi = createApi({
  reducerPath: 'militaryEventsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['CommunityEvents', 'MyRsvps'],
  endpoints: (builder) => ({
    /** `location` is matched (case-insensitive) against the event's location text. */
    listUpcomingEvents: builder.query<{ items: ApiCommunityEvent[] }, { location?: string } | void>({
      query: (args) => ({
        url: '/events',
        method: 'GET',
        params: { upcoming: true, pageSize: 50, ...(args && args.location ? { location: args.location } : {}) },
      }),
      providesTags: ['CommunityEvents'],
    }),
    getCommunityEvent: builder.query<ApiCommunityEvent, string>({
      query: (id) => ({ url: `/events/${id}`, method: 'GET' }),
      providesTags: ['CommunityEvents'],
    }),
    listMyRsvps: builder.query<string[], void>({
      query: () => ({ url: '/events/rsvps/mine', method: 'GET' }),
      providesTags: ['MyRsvps'],
    }),
    rsvpToEvent: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/events/${id}/rsvp`, method: 'POST' }),
      invalidatesTags: ['MyRsvps', 'CommunityEvents'],
    }),
    cancelRsvp: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/events/${id}/rsvp`, method: 'DELETE' }),
      invalidatesTags: ['MyRsvps', 'CommunityEvents'],
    }),
  }),
});

export const {
  useListUpcomingEventsQuery,
  useGetCommunityEventQuery,
  useListMyRsvpsQuery,
  useRsvpToEventMutation,
  useCancelRsvpMutation,
} = militaryEventsApi;
