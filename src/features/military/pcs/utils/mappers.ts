// src/features/military/pcs/utils/mappers.ts
//
// The PCS tab's screens/components were built against display-cased types
// (pcs.types.ts: 'High' | 'Medium' | 'Low', 'Pending' | 'In Progress' |
// 'Completed', 'Housing' | 'Utilities' | ...). The backend uses lowercase/
// snake_case enum values instead (TaskPriority/TaskStatus/TaskCategory in
// common/constants/enums.ts: 'high', 'in_progress', 'housing', ...). These
// maps translate both ways so the existing UI code needs zero changes.

import type { ApiMove, ApiPcsDashboard, ApiPcsTask } from '../../home/services/homeApi';
import type {
  CurrentMove,
  PCSDashboardData,
  PCSTask,
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from '../types/pcs.types';

/* ------------------------------------------------------------------ */
/* Enum maps                                                           */
/* ------------------------------------------------------------------ */

const PRIORITY_TO_UI: Record<string, TaskPriority> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};
const PRIORITY_TO_API: Record<TaskPriority, string> = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
};

const STATUS_TO_UI: Record<string, TaskStatus> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};
const STATUS_TO_API: Record<TaskStatus, string> = {
  Pending: 'pending',
  'In Progress': 'in_progress',
  Completed: 'completed',
};

const CATEGORY_TO_UI: Record<string, TaskCategory> = {
  housing: 'Housing',
  utilities: 'Utilities',
  education: 'Education',
  documents: 'Documents',
  storage: 'Storage',
  moving: 'Moving',
  childcare: 'Childcare',
  admin: 'Admin',
  healthcare: 'Healthcare',
  finance: 'Finance',
};
const CATEGORY_TO_API: Record<TaskCategory, string> = {
  Housing: 'housing',
  Utilities: 'utilities',
  Education: 'education',
  Documents: 'documents',
  Storage: 'storage',
  Moving: 'moving',
  Childcare: 'childcare',
  Admin: 'admin',
  Healthcare: 'healthcare',
  Finance: 'finance',
};

export function priorityToUi(value: string): TaskPriority {
  return PRIORITY_TO_UI[value] ?? 'Medium';
}
export function priorityToApi(value: TaskPriority): string {
  return PRIORITY_TO_API[value];
}

export function statusToUi(value: string): TaskStatus {
  return STATUS_TO_UI[value] ?? 'Pending';
}
export function statusToApi(value: TaskStatus): string {
  return STATUS_TO_API[value];
}

export function categoryToUi(value: string): TaskCategory {
  return CATEGORY_TO_UI[value] ?? 'Admin';
}
export function categoryToApi(value: TaskCategory): string {
  return CATEGORY_TO_API[value];
}

/* ------------------------------------------------------------------ */
/* Task / Move / Dashboard mapping                                     */
/* ------------------------------------------------------------------ */

export function mapTask(task: ApiPcsTask): PCSTask {
  return {
    id: task.id,
    name: task.name,
    // description/reminder/notes aren't on ApiPcsTask (homeApi's type only
    // declares the fields the Home tab reads) — they come back from the
    // backend regardless since CreateTaskDto/PcsTask entity has them; read
    // them defensively off the raw object so nothing is lost.
    description: (task as unknown as { description?: string }).description ?? '',
    category: categoryToUi((task as unknown as { category?: string }).category ?? 'admin'),
    priority: priorityToUi(task.priority),
    status: statusToUi(task.status),
    dueDate: task.dueDate ?? '',
    reminder: (task as unknown as { reminder?: string }).reminder ?? '',
    notes: (task as unknown as { notes?: string }).notes ?? '',
    createdAt: task.createdAt,
  };
}

export function mapCurrentMove(move: ApiMove, completedCount: number, totalCount: number): CurrentMove {
  return {
    from: move.fromLocation,
    to: move.toLocation,
    moveDate: move.moveDate,
    totalTasks: totalCount,
    completedTasks: completedCount,
  };
}

/**
 * Maps the raw GET /pcs/dashboard payload into the shape the PCS screens
 * were built against. Returns null when the signed-in user hasn't created
 * a move yet — callers should show a "create your move" state rather than
 * rendering an empty/zeroed dashboard.
 */
export function mapPcsDashboard(dashboard: ApiPcsDashboard | undefined): PCSDashboardData | null {
  if (!dashboard?.move) return null;
  return {
    currentMove: mapCurrentMove(dashboard.move, dashboard.completedCount, dashboard.totalCount),
    tasks: dashboard.tasks.map(mapTask),
  };
}