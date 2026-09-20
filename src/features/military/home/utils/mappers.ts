// src/features/military/home/utils/mappers.ts
//
// STEP 1: mapMovePlan.
// STEP 2: mapChecklist.
// STEP 3: mapReminders.
// STEP 4: mapProperty.
// STEP 5: mapConversation.

import { colors } from '../../../../shared/theme';
import { formatDistance, formatRelativeTime, getInitials } from '../../../../shared/utils/formatters';
import type { ApiPcsDashboard, ApiPcsTask, ApiProperty } from '../services/homeApi';
import type { ApiConversation } from '../../../messaging/services/messagingApi';
import type { ChecklistSummary, Message, MovePlan, Property, Reminder } from '../types/home.types';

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

/** True when the task actually has a reminder set — not unset/empty and
 * not the 'None' placeholder used by the New Task form's reminder picker. */
function hasReminder(task: ApiPcsTask): boolean {
  const r = task.reminder?.trim();
  return !!r && r !== 'None';
}

/**
 * Incomplete tasks that have a reminder set, soonest due first, capped to
 * `limit` — same 4-item card design as the mock, real data underneath.
 */
export function mapReminders(dashboard: ApiPcsDashboard | undefined, limit = 4): Reminder[] {
  const tasks = dashboard?.tasks ?? [];
  return tasks
    .filter((task) => task.status !== 'completed' && hasReminder(task))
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

/* ------------------------------------------------------------------ */
/* STEP 4 — FeaturedProperties                                         */
/* ------------------------------------------------------------------ */

/** TypeORM `numeric` columns arrive as strings over JSON. */
function toNumber(value: number | string | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

/** Great-circle distance in miles between two lat/lng pairs. */
function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8; // Earth radius, miles
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export interface MapPropertyOrigin {
  /** The user's PCS destination — from militaryProfile.destinationLatitude
   * / destinationLongitude (GET /users/me). Either can be null/undefined
   * if the user hasn't completed military onboarding. */
  lat: number | null | undefined;
  lng: number | null | undefined;
}

export function mapProperty(
  property: ApiProperty,
  savedIds: Set<string>,
  origin?: MapPropertyOrigin,
): Property {
  const images = [...(property.images ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);

  // TypeORM `numeric` columns deserialize as strings over JSON.
  const baths = typeof property.baths === 'number' ? property.baths : Number(property.baths ?? 0);

  const propertyLat = toNumber(property.lat);
  const propertyLng = toNumber(property.lng);
  const originLat = toNumber(origin?.lat);
  const originLng = toNumber(origin?.lng);

  // "—" (not a fabricated number) when either side is missing coordinates
  // — the user hasn't finished onboarding, or this particular listing has
  // no lat/lng set.
  const distance =
    originLat !== null && originLng !== null && propertyLat !== null && propertyLng !== null
      ? formatDistance(haversineMiles(originLat, originLng, propertyLat, propertyLng))
      : '—';

  return {
    id: property.id,
    name: property.title,
    image: images[0]?.url,
    // Stored in CENTS server-side — dividing by 100 is required, not
    // decoration, or a $2,450 rental renders as $245,000.
    price: `$${Math.round(property.baseRent / 100).toLocaleString('en-US')}`,
    location: `${property.city}, ${property.state}`,
    beds: `${property.beds} bd`,
    baths: `${Number.isFinite(baths) ? baths : 0} ba`,
    distance,
    // GET /properties only ever returns approved listings, so anything
    // reaching this carousel has already cleared admin review.
    verified: property.approvalStatus === 'approved',
    isSaved: savedIds.has(property.id),
  };
}

/* ------------------------------------------------------------------ */
/* STEP 5 — RecentMessages                                             */
/* ------------------------------------------------------------------ */

/**
 * Reuses the shared `messagingApi`'s conversation shape — same
 * `/conversations` table every flow (military/landlord/partner) reads
 * from, so there's nothing new to fetch here, only to reshape for this
 * card's `Message` view model.
 */
export function mapConversation(
  conversation: ApiConversation,
  currentUserId: string | undefined,
): Message {
  // A 1:1 conversation has two participants; show whichever one isn't me.
  // A group thread (if this app ever has one) falls back to listing every
  // other participant's name.
  const others = (conversation.participants ?? []).filter(
    (participant) => participant.userId !== currentUserId,
  );
  const names = others.map((participant) => participant.user?.name).filter(Boolean) as string[];
  const sender = names.length ? names.join(', ') : 'Unknown';
  // Only show an avatar image for a genuine 1:1 — a group thread has no
  // single face to represent it, so it falls back to initials instead.
  const avatar = others.length === 1 ? (others[0].user?.avatar ?? null) : null;

  const last = conversation.lastMessage;

  return {
    id: conversation.id,
    conversationId: conversation.id,
    sender,
    message: last?.content ?? 'No messages yet',
    time: formatRelativeTime(last?.sentAt ?? conversation.updatedAt),
    initials: names.length ? getInitials(sender) : '?',
    avatar,
    unreadCount: conversation.unreadCount || undefined,
  };
}