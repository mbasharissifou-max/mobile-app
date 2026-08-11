// src/features/military/pcs/hooks/usePCSDashboard.ts
import { useState, useCallback } from 'react';
import { MOCK_PCS_DATA } from '../constants/pcsData';
import { PCSTask, PCSDashboardData } from '../types/pcs.types';

export function usePCSDashboard() {
  const [data, setData] = useState<PCSDashboardData>(MOCK_PCS_DATA);

  const pendingTasks = data.tasks.filter((t) => t.status !== 'Completed');

  const markCompleted = useCallback((id: string) => {
    setData((prev) => {
      const tasks = prev.tasks.map((t) =>
        t.id === id ? { ...t, status: 'Completed' as const } : t
      );
      const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
      return {
        ...prev,
        tasks,
        currentMove: { ...prev.currentMove, completedTasks },
      };
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setData((prev) => {
      const tasks = prev.tasks.filter((t) => t.id !== id);
      const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
      return {
        ...prev,
        tasks,
        currentMove: {
          ...prev.currentMove,
          totalTasks: tasks.length,
          completedTasks,
        },
      };
    });
  }, []);

  const addTask = useCallback((task: Omit<PCSTask, 'id' | 'createdAt'>) => {
    const newTask: PCSTask = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setData((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
      currentMove: {
        ...prev.currentMove,
        totalTasks: prev.currentMove.totalTasks + 1,
      },
    }));
  }, []);

  return {
    currentMove: data.currentMove,
    pendingTasks,
    allTasks: data.tasks,
    markCompleted,
    deleteTask,
    addTask,
  };
}
