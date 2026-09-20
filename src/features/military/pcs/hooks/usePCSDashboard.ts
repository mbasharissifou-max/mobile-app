// src/features/military/pcs/hooks/usePCSDashboard.ts
//
// Real backend data — GET /pcs/dashboard (shared with the Home tab's
// useMovePlan/useMovingChecklist/useUpcomingReminders via homeApi's cache,
// so mounting this alongside those doesn't trigger a second network call)
// plus the PCS tab's own create/update/delete mutations (pcsApi.ts).
//
// Keeps the exact same return shape the mock version had (currentMove,
// pendingTasks, allTasks, markCompleted, deleteTask, addTask) so
// PCSDashboardScreen, NewTaskScreen and TaskDetailsScreen need no changes.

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

  const markCompleted = useCallback(
    (id: string) => {
      updateTaskMutation({ taskId: id, status: statusToApi('Completed') });
    },
    [updateTaskMutation],
  );

  const deleteTask = useCallback(
    (id: string) => {
      deleteTaskMutation(id);
    },
    [deleteTaskMutation],
  );

  const addTask = useCallback(
    (task: Omit<PCSTask, 'id' | 'createdAt'>) => {
      const moveId = data?.move?.id;
      if (!moveId) return; // no active move — nothing to attach the task to
      createTaskMutation({
        moveId,
        name: task.name,
        description: task.description || undefined,
        category: categoryToApi(task.category),
        priority: priorityToApi(task.priority),
        dueDate: task.dueDate || undefined,
        reminder: task.reminder || undefined,
        notes: task.notes || undefined,
      });
    },
    [createTaskMutation, data?.move?.id],
  );

  return {
    currentMove: dashboard?.currentMove ?? null,
    pendingTasks,
    allTasks,
    loading: isLoading,
    error: error ? ((error as { message?: string }).message ?? 'Could not load your PCS move.') : null,
    hasMove: !!data?.move,
    refetch,
    markCompleted,
    deleteTask,
    addTask,
  };
}