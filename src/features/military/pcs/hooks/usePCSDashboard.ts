// src/features/military/pcs/hooks/usePCSDashboard.ts
//
// Real backend data — GET /pcs/dashboard (shared with the Home tab's
// useMovePlan/useMovingChecklist/useUpcomingReminders via homeApi's cache,
// so mounting this alongside those doesn't trigger a second network call)
// plus the PCS tab's own create/update/delete mutations (pcsApi.ts).
//
// The write helpers (markCompleted, reopenTask, deleteTask, addTask,
// updateTask) return promises that REJECT when the server call fails, so
// screens only show a success toast / navigate back after a real save.

import { useCallback, useMemo } from 'react';
import { useGetPcsDashboardQuery } from '../../home/services/homeApi';
import {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useUpdateTaskMutation,
} from '../services/pcsApi';
import { categoryToApi, mapPcsDashboard, priorityToApi, statusToApi } from '../utils/mappers';
import { PCSTask } from '../types/pcs.types';

export function usePCSDashboard() {
  const { data, isLoading, error, refetch } = useGetPcsDashboardQuery();
  const [createTaskMutation] = useCreateTaskMutation();
  const [updateTaskMutation] = useUpdateTaskMutation();
  const [deleteTaskMutation] = useDeleteTaskMutation();

  const dashboard = useMemo(() => mapPcsDashboard(data), [data]);

  const allTasks = dashboard?.tasks ?? [];
  const pendingTasks = allTasks.filter((t) => t.status !== 'Completed');

  const completedTasks = allTasks.filter((t) => t.status === 'Completed');

  const markCompleted = useCallback(
    async (id: string) => {
      await updateTaskMutation({ taskId: id, status: statusToApi('Completed') }).unwrap();
    },
    [updateTaskMutation],
  );

  const reopenTask = useCallback(
    async (id: string) => {
      await updateTaskMutation({ taskId: id, status: statusToApi('Pending') }).unwrap();
    },
    [updateTaskMutation],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      await deleteTaskMutation(id).unwrap();
    },
    [deleteTaskMutation],
  );

  const addTask = useCallback(
    async (task: Omit<PCSTask, 'id' | 'createdAt'>) => {
      const moveId = data?.move?.id;
      if (!moveId) throw new Error('Set up your move before adding tasks.');
      await createTaskMutation({
        moveId,
        name: task.name,
        description: task.description || undefined,
        category: categoryToApi(task.category),
        priority: priorityToApi(task.priority),
        dueDate: task.dueDate || undefined,
        reminder: task.reminder || undefined,
        notes: task.notes || undefined,
      }).unwrap();
    },
    [createTaskMutation, data?.move?.id],
  );

  const updateTask = useCallback(
    async (id: string, task: Omit<PCSTask, 'id' | 'createdAt' | 'status'>) => {
      await updateTaskMutation({
        taskId: id,
        name: task.name,
        description: task.description ?? '',
        category: categoryToApi(task.category),
        priority: priorityToApi(task.priority),
        dueDate: task.dueDate || undefined,
        reminder: task.reminder ?? '',
        notes: task.notes ?? '',
      }).unwrap();
    },
    [updateTaskMutation],
  );

  return {
    currentMove: dashboard?.currentMove ?? null,
    pendingTasks,
    allTasks,
    completedTasks,
    loading: isLoading,
    error: error ? ((error as { message?: string }).message ?? 'Could not load your PCS move.') : null,
    hasMove: !!data?.move,
    refetch,
    markCompleted,
    reopenTask,
    deleteTask,
    addTask,
    updateTask,
  };
}