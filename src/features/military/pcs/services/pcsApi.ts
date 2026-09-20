// src/features/military/pcs/services/pcsApi.ts
//
// Mutations for the PCS tab (create/update/delete task, create move).
// Reads still go through homeApi's `useGetPcsDashboardQuery` (see
// ../../home/services/homeApi.ts) — that's the single GET /pcs/dashboard
// endpoint already shared by the Home tab's MovePlanCard, MovingChecklist
// and UpcomingReminders. Duplicating the query here would just create a
// second RTK Query cache entry for the same URL, so instead this slice
// only owns the mutations and invalidates homeApi's `PcsDashboard` tag
// directly by dispatching homeApi.util.invalidateTags — that's what
// actually triggers a refetch of the shared cache after a write.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';
import { homeApi } from '../../home/services/homeApi';
import type { ApiMove, ApiPcsTask } from '../../home/services/homeApi';

export interface CreateMoveArgs {
  fromLocation: string;
  toLocation: string;
  moveDate: string; // ISO date string
}

export interface CreateTaskArgs {
  moveId: string;
  name: string;
  description?: string;
  category: string; // backend TaskCategory value, e.g. 'housing'
  priority?: string; // backend TaskPriority value, e.g. 'high'
  dueDate?: string;
  reminder?: string;
  notes?: string;
}

export interface UpdateTaskArgs {
  taskId: string;
  name?: string;
  description?: string;
  category?: string;
  priority?: string;
  status?: string; // backend TaskStatus value, e.g. 'completed'
  dueDate?: string;
  reminder?: string;
  notes?: string;
}

export const pcsApi = createApi({
  reducerPath: 'pcsApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    createMove: builder.mutation<ApiMove, CreateMoveArgs>({
      query: (body) => ({ url: '/pcs/moves', method: 'POST', body }),
      onQueryStarted: async (_args, { queryFulfilled, dispatch }) => {
        await queryFulfilled;
        dispatch(homeApi.util.invalidateTags(['PcsDashboard']));
      },
    }),

    createTask: builder.mutation<ApiPcsTask, CreateTaskArgs>({
      query: ({ moveId, ...body }) => ({
        url: `/pcs/moves/${moveId}/tasks`,
        method: 'POST',
        body,
      }),
      onQueryStarted: async (_args, { queryFulfilled, dispatch }) => {
        await queryFulfilled;
        dispatch(homeApi.util.invalidateTags(['PcsDashboard']));
      },
    }),

    updateTask: builder.mutation<ApiPcsTask, UpdateTaskArgs>({
      query: ({ taskId, ...body }) => ({
        url: `/pcs/tasks/${taskId}`,
        method: 'PATCH',
        body,
      }),
      onQueryStarted: async (_args, { queryFulfilled, dispatch }) => {
        await queryFulfilled;
        dispatch(homeApi.util.invalidateTags(['PcsDashboard']));
      },
    }),

    deleteTask: builder.mutation<{ message: string }, string>({
      query: (taskId) => ({ url: `/pcs/tasks/${taskId}`, method: 'DELETE' }),
      onQueryStarted: async (_taskId, { queryFulfilled, dispatch }) => {
        await queryFulfilled;
        dispatch(homeApi.util.invalidateTags(['PcsDashboard']));
      },
    }),
  }),
});

export const {
  useCreateMoveMutation,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = pcsApi;