// Shared by the military and landlord notification screens.
// GET /notifications, PATCH /notifications/:id/read, PATCH /notifications/read-all.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../store/baseQuery';

export interface ApiNotification {
  id: string;
  type: string;
  title: string;
  description?: string | null;
  isRead: boolean;
  createdAt: string;
  /** Deep-link payload set by the backend (ids of the source entity). */
  data?: NotificationData | null;
}

export interface NotificationData {
  propertyId?: string;
  inquiryId?: string;
  conversationId?: string;
  jobId?: string;
  applicationId?: string;
  eventId?: string;
  reportId?: string;
  bookingId?: string;
  listingId?: string;
}

interface ApiPage<T> {
  items: T[];
}

export const notificationsApi = createApi({
  reducerPath: 'notificationsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Notifications'],
  endpoints: (builder) => ({
    listNotifications: builder.query<ApiPage<ApiNotification>, void>({
      query: () => ({ url: '/notifications', method: 'GET', params: { pageSize: 100 } }),
      providesTags: ['Notifications'],
      keepUnusedDataFor: 5,
    }),
    markNotificationRead: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'PATCH' }),
      invalidatesTags: ['Notifications'],
    }),
    markAllNotificationsRead: builder.mutation<unknown, void>({
      query: () => ({ url: '/notifications/read-all', method: 'PATCH' }),
      invalidatesTags: ['Notifications'],
    }),
  }),
});

export const {
  useListNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = notificationsApi;

/** "2m ago", "3h ago", "Yesterday", "Mar 4" */
export function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const minutes = Math.max(0, Math.round((Date.now() - then) / 60000));
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const ICONS: Record<string, string> = {
  landlord_reply: '💬',
  property_verified: '✅',
  pcs_reminder: '📋',
  utility_setup: '⚡',
  job_posted: '💼',
  bah_updated: '💰',
  ai_summary: '🤖',
  school_info: '🏫',
  new_listing: '🏠',
  inquiry: '📨',
  property: '🏠',
  verification: '✅',
  payment: '💳',
  message: '💬',
  report: '🚩',
  event: '📅',
  job: '💼',
  resource: '📍',
};

export const notificationIcon = (type: string) => ICONS[type] ?? '🔔';
