// src/features/military/home/utils/mappers.ts
//
// STEP 1: mapMovePlan.
// STEP 2: mapChecklist.
// STEP 3: mapReminders. Mappers for properties/messages get added here in
// later steps.

import { colors } from '../../../../shared/theme';
import type { ApiPcsDashboard, ApiPcsTask } from '../services/homeApi';
import type { ChecklistSummary, MovePlan, Reminder } from '../types/home.types';

export function mapMovePlan(dashboard: ApiPcsDashboard | undefined): MovePlan | null {
  const move = dashboard?.move;
  if (!move) return null;

  const total = dashboard?.totalCount ?? 0;
  const completed = dashboard?.completedCount ?? 0;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  let status = 'Planning';
  if (progressPercent >= 100 && total > 0) status = 'Complete';
  else if (progressPercent > 0) status = 'In Progress';

  const parsed = new Date(move.moveDate);
  const moveDateLabel = Number.isNaN(parsed.getTime())
    ? move.moveDate
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return {
    id: move.id,
    from: move.fromLocation,
    to: move.toLocation,
    moveDate: move.moveDate,
    moveDateLabel,
    status,
    progressPercent,
  };
}

/** Tasks with no due date sink to the bottom; earlier due dates first. */
function sortByDueDate(a: ApiPcsTask, b: ApiPcsTask): number {
  if (!a.dueDate && !b.dueDate) return 0;
  if (!a.dueDate) return 1;
  if (!b.dueDate) return -1;
  return a.dueDate.localeCompare(b.dueDate);
}

export function mapChecklist(dashboard: ApiPcsDashboard | undefined): ChecklistSummary {
  const tasks = dashboard?.tasks ?? [];
  const totalCount = dashboard?.totalCount ?? tasks.length;
  const completedCount = dashboard?.completedCount ?? 0;

  // Badges show the first six real tasks (earliest due first) rather than
  // a proportional fake split, so a badge maps to an actual checklist item
  // — same card design (6 slots), real data underneath.
  const badges = [...tasks]
    .sort(sortByDueDate)
    .slice(0, 6)
    .map((task) => ({ id: task.id, completed: task.status === 'completed' }));

  return {
    completedCount,
    totalCount,
    progressPercent: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    badges,
  };
}

/* ------------------------------------------------------------------ */
/* STEP 3 — UpcomingReminders                                          */
/* ------------------------------------------------------------------ */

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Whole days from today to `dateStr`. Negative means overdue. */
function daysUntil(dateStr: string): number | null {
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return null;
  const diffMs = startOfDay(target).getTime() - startOfDay(new Date()).getTime();
  return Math.round(diffMs / 86_400_000);
}

/** "Today" / "Tomorrow" / a weekday name / "Next Week" / "Mar 12". */
function formatDueLabel(dueDate: string | null | undefined): string {
  if (!dueDate) return 'No date';
  const days = daysUntil(dueDate);
  if (days === null) return dueDate;
  if (days < 0) return days === -1 ? 'Yesterday' : 'Overdue';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days <= 6) return new Date(dueDate).toLocaleDateString('en-US', { weekday: 'long' });
  if (days <= 13) return 'Next Week';
  return new Date(dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Urgency colour. Due date drives it first; priority is a tiebreaker so a
 * `high` priority task still reads as urgent even if its due date is
 * further out.
 */
function reminderColor(task: ApiPcsTask): string {
  const days = task.dueDate ? daysUntil(task.dueDate) : null;
  if (days !== null && days <= 1) return colors.error;
  if (task.priority === 'high') return colors.error;
  if (days !== null && days <= 6) return colors.warning;
  if (task.priority === 'medium' && days !== null && days <= 13) return colors.warning;
  return colors.primary;
}

/**
 * Incomplete tasks only, soonest due first, capped to `limit` — same 4-item
 * card design as the mock, real data underneath.
 */
export function mapReminders(dashboard: ApiPcsDashboard | undefined, limit = 4): Reminder[] {
  const tasks = dashboard?.tasks ?? [];
  return tasks
    .filter((task) => task.status !== 'completed')
    .sort(sortByDueDate)
    .slice(0, limit)
    .map((task) => {
      const color = reminderColor(task);
      return {
        id: task.id,
        title: task.name,
        date: formatDueLabel(task.dueDate),
        dotColor: color,
        textColor: color,
        taskId: task.id,
      };
    });
}