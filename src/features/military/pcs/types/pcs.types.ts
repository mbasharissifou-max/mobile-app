// src/features/military/pcs/types/pcs.types.ts

export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'Completed' | 'In Progress';

export type TaskCategory =
  | 'Housing'
  | 'Utilities'
  | 'Education'
  | 'Documents'
  | 'Storage'
  | 'Moving'
  | 'Childcare'
  | 'Admin'
  | 'Healthcare'
  | 'Finance';

export interface PCSTask {
  id: string;
  name: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;       // ISO date string e.g. "2025-08-15"
  reminder?: string;     // e.g. "1 Day Before"
  notes?: string;
  createdAt: string;     // ISO date string
}

export interface CurrentMove {
  from: string;
  to: string;
  moveDate: string;
  totalTasks: number;
  completedTasks: number;
}

export interface PCSDashboardData {
  currentMove: CurrentMove;
  tasks: PCSTask[];
}

export interface NewTaskFormValues {
  name: string;
  description: string;
  category: TaskCategory | null;
  priority: TaskPriority | null;
  dueDate: string;
  reminder: string;
  notes: string;
}
