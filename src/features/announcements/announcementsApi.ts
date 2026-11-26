// Admin announcements shown to every role: GET /announcements.
// Tolerates both `{ items: [...] }` and a bare array, and both `body` and
// `content` for the text (backend field names may differ slightly).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../store/baseQuery';

export type AnnouncementPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface Announcement {
  id: string;
  title: string;
  body: string;
  priority: AnnouncementPriority;
  publishedAt: string | null;
  targetAudience: string | null;
}

interface RawAnnouncement {
  id: string;
  title?: string;
  body?: string | null;
  content?: string | null;
  priority?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
  targetAudience?: string | null;
  audience?: string | null;
}

function normalizePriority(p?: string | null): AnnouncementPriority {
  const v = (p ?? '').toLowerCase();
  if (v === 'urgent') return 'urgent';
  if (v === 'high') return 'high';
  if (v === 'low' || v === 'info') return 'low';
  return 'normal';
}

export const announcementsApi = createApi({
  reducerPath: 'announcementsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Announcements'],
  endpoints: (builder) => ({
    listAnnouncements: builder.query<Announcement[], void>({
      query: () => ({ url: '/announcements', method: 'GET' }),
      transformResponse: (res: { items?: RawAnnouncement[] } | RawAnnouncement[] | null) => {
        const raw = Array.isArray(res) ? res : (res?.items ?? []);
        return raw
          .map((a) => ({
            id: a.id,
            title: a.title ?? '',
            body: a.body ?? a.content ?? '',
            priority: normalizePriority(a.priority),
            publishedAt: a.publishedAt ?? a.createdAt ?? null,
            targetAudience: a.targetAudience ?? a.audience ?? null,
          }))
          .sort((x, y) => (y.publishedAt ?? '').localeCompare(x.publishedAt ?? ''));
      },
      providesTags: ['Announcements'],
    }),
  }),
});

export const { useListAnnouncementsQuery } = announcementsApi;
