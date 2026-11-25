// src/features/military/home/services/homeApi.ts
//
// STEP 1: GET /pcs/dashboard (MovePlanCard, MovingChecklist,
//         UpcomingReminders all read this one endpoint).
// STEP 4: GET /properties, GET /properties/saved/mine,
//         POST /properties/:id/save — for FeaturedProperties.
// STEP 6: GET /notifications/unread-count — for GreetingHeader's bell dot.
// More endpoints (messages, notifications) get added here in later
// steps — see the chat for the full section-by-section plan.
//
// Response is already unwrapped from the backend envelope by
// `apiBaseQuery` (see src/store/baseQuery.ts), so the types below
// describe the inner `data` payload directly.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export type ApiTaskStatus = 'pending' | 'in_progress' | 'completed';
export type ApiTaskPriority = 'low' | 'medium' | 'high';

/** Mirrors `PcsTask` (backend: src/database/entities/pcs-task.entity.ts). */
export interface ApiPcsTask {
  id: string;
  moveId: string;
  name: string;
  status: ApiTaskStatus;
  /** Added for STEP 3 (UpcomingReminders urgency color) — was already
   * returned by the backend, just not declared on this type yet. */
  priority: ApiTaskPriority;
  dueDate?: string | null;
  /** "1 Day Before", "1 Week Before", etc., or unset/'None' — was already
   * returned by the backend, just not declared here yet. UpcomingReminders
   * only surfaces tasks where this is set to something other than empty/
   * 'None'. */
  reminder?: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Mirrors `Move` (backend: src/database/entities/move.entity.ts). */
export interface ApiMove {
  id: string;
  userId: string;
  fromLocation: string;
  toLocation: string;
  /** ISO date string, e.g. '2026-08-15' — TypeORM `type: 'date'`. */
  moveDate: string;
  tasks: ApiPcsTask[];
}

/**
 * Mirrors `PcsService.dashboard()` exactly. `move` is `null` when the
 * signed-in user hasn't created a move yet.
 */
export interface ApiPcsDashboard {
  move: ApiMove | null;
  tasks: ApiPcsTask[];
  completedCount: number;
  totalCount: number;
}

/* ------------------------------------------------------------------ */
/* STEP 4 — properties                                                 */
/* ------------------------------------------------------------------ */

/** Mirrors `PropertyImage`. */
export interface ApiPropertyImage {
  id: string;
  propertyId: string;
  url: string;
  sortOrder: number;
}

/** Mirrors `Property` — only the fields FeaturedProperties actually reads. */
export interface ApiProperty {
  id: string;
  title: string;
  approvalStatus: string;
  city: string;
  state: string;
  /** Stored in CENTS server-side (seed-bulk.ts: `randInt(1200,3500) * 100`). */
  baseRent: number;
  beds: number;
  /** TypeORM `numeric` column — deserializes as a string over JSON. */
  baths: number | string;
  /** Nullable — some listings have no coordinates set. Also a `numeric`
   * column, so may arrive as a string. */
  lat?: number | string | null;
  lng?: number | string | null;
  images?: ApiPropertyImage[];
}

/** Mirrors `paginateArray()` (backend: src/common/dto/pagination.dto.ts). */
export interface ApiPaginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface BrowsePropertiesArgs {
  page?: number;
  pageSize?: number;
  city?: string;
}

export const homeApi = createApi({
  reducerPath: 'homeApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PcsDashboard', 'FeaturedProperties', 'SavedProperties', 'NotificationCount'],
  endpoints: (builder) => ({
    getPcsDashboard: builder.query<ApiPcsDashboard, void>({
      query: () => ({ url: '/pcs/dashboard', method: 'GET' }),
      providesTags: ['PcsDashboard'],
    }),

    /** Public endpoint — only ever returns approved + available listings. */
    getFeaturedProperties: builder.query<ApiPaginated<ApiProperty>, BrowsePropertiesArgs | void>({
      query: (args) => ({
        url: '/properties',
        method: 'GET',
        params: { page: 1, pageSize: 6, ...(args ?? {}) },
      }),
      providesTags: ['FeaturedProperties'],
    }),

    /** The heart button's initial state comes from this list of ids. */
    getSavedPropertyIds: builder.query<string[], void>({
      query: () => ({ url: '/properties/saved/mine', method: 'GET' }),
      transformResponse: (response: ApiProperty[]) =>
        Array.isArray(response) ? response.map((p) => p.id) : [],
      providesTags: ['SavedProperties'],
    }),

    /**
     * The endpoint is a toggle server-side, returning { saved: boolean }.
     * Optimistically patches the saved-ids cache so the heart flips
     * instantly, and rolls back automatically if the request fails.
     */
    togglePropertySave: builder.mutation<{ saved: boolean }, string>({
      query: (propertyId) => ({ url: `/properties/${propertyId}/save`, method: 'POST' }),
      onQueryStarted: async (propertyId, { dispatch, queryFulfilled }) => {
        const patch = dispatch(
          homeApi.util.updateQueryData('getSavedPropertyIds', undefined, (draft) => {
            const index = draft.indexOf(propertyId);
            if (index >= 0) draft.splice(index, 1);
            else draft.push(propertyId);
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),

    /**
     * Drives the red dot on GreetingHeader's notification bell.
     * `NotificationsService.unreadCount()` returns a bare number
     * (`repository.count(...)`), which the envelope interceptor passes
     * straight through as `data` — no object wrapper to unwrap here.
     */
    getUnreadNotificationCount: builder.query<number, void>({
      query: () => ({ url: '/notifications/unread-count', method: 'GET' }),
      providesTags: ['NotificationCount'],
    }),
  }),
});

export const {
  useGetPcsDashboardQuery,
  useGetFeaturedPropertiesQuery,
  useGetSavedPropertyIdsQuery,
  useTogglePropertySaveMutation,
  useGetUnreadNotificationCountQuery,
} = homeApi;