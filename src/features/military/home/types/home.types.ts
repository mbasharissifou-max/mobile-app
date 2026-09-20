// src/features/military/home/types/home.types.ts
//
// STEP 1: added `MovePlan`.
// STEP 2: added `ChecklistSummary`.
// STEP 3: (Reminder unchanged, reused as-is).
// STEP 4: added `isSaved` to `Property` for the real save-toggle heart
// button. Message is UNCHANGED — still mock, gets its own step later.

import { Ionicons } from "@expo/vector-icons";
import { Href } from "expo-router";
export type IoniconName = keyof typeof Ionicons.glyphMap;

export interface QuickAction {
  id: string;
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  isYellow?: boolean;
  route?: Href;
}

export interface Property {
  id: string;
  name: string;
  image?: string;
  price: string;
  location: string;
  beds: string;
  baths: string;
  distance: string;
  verified?: boolean;
  /** STEP 4: from GET /properties/saved/mine. Drives the heart icon. */
  isSaved: boolean;
}

export interface Message {
  id: string;
  /** STEP 5: same as `id` (both are the conversation's id) — the card's
   * navigation reads this name specifically, kept distinct for clarity. */
  conversationId: string;
  sender: string;
  message: string;
  time: string;
  initials?: string;
  avatar?: any;
  unreadCount?: number;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  dotColor: string;
  textColor: string;
  taskId?: string;
}

/* ------------------------------------------------------------------ */
/* NEW — for the real MovePlanCard                                     */
/* ------------------------------------------------------------------ */

/** Derived from GET /pcs/dashboard, feeds MovePlanCard. */
export interface MovePlan {
  id: string;
  from: string;
  to: string;
  /** Raw ISO date, kept in case a caller needs to re-format it. */
  moveDate: string;
  /** Display form, e.g. "Aug 15". */
  moveDateLabel: string;
  /** "Planning" | "In Progress" | "Complete" — derived from progress. */
  status: string;
  /** 0–100, from completedCount / totalCount. */
  progressPercent: number;
}

/* ------------------------------------------------------------------ */
/* NEW — for the real MovingChecklist                                  */
/* ------------------------------------------------------------------ */

/** Derived from GET /pcs/dashboard, feeds MovingChecklist. */
export interface ChecklistSummary {
  completedCount: number;
  totalCount: number;
  /** 0–100, from completedCount / totalCount. */
  progressPercent: number;
  /**
   * Up to 6 real tasks for the badge row, soonest-due first. Card design
   * always shows exactly 6 slots — MovingChecklist pads any remainder
   * with inactive placeholders, same as the original mock's 6-item array.
   */
  badges: { id: string; completed: boolean }[];
}