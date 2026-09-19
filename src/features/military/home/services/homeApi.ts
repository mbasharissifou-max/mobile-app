// src/features/military/home/services/homeApi.ts
//
// STEP 1 of the Home tab integration: only the PCS dashboard endpoint,
// which is all MovePlanCard needs. More endpoints (properties, messages,
// notifications) get added here in later steps once this one is verified
// working — see the chat for the full section-by-section plan.
//
//   GET /pcs/dashboard -> PcsController.dashboard() -> PcsService.dashboard()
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

export const homeApi = createApi({
  reducerPath: 'homeApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PcsDashboard'],
  endpoints: (builder) => ({
    getPcsDashboard: builder.query<ApiPcsDashboard, void>({
      query: () => ({ url: '/pcs/dashboard', method: 'GET' }),
      providesTags: ['PcsDashboard'],
    }),
  }),
});

export const { useGetPcsDashboardQuery } = homeApi;