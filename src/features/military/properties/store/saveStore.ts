// src/features/military/properties/store/savedStore.ts
//
// A tiny module-level singleton so every screen that calls useSavedIds()
// shares exactly one Set<string> and re-renders together when it changes.
// No Redux / Zustand / Context needed.

import { MOCK_PROPERTIES } from '../constants/propertyData';

// ── state ──────────────────────────────────────────────────────────────────
let _savedIds: Set<string> = new Set(
  MOCK_PROPERTIES.filter((p) => p.isSaved).map((p) => p.id)
);

// ── listeners ──────────────────────────────────────────────────────────────
type Listener = () => void;
const _listeners: Set<Listener> = new Set();

function notify() {
  _listeners.forEach((fn) => fn());
}

// ── public API ─────────────────────────────────────────────────────────────
export const savedStore = {
  /** Current snapshot — treat as immutable. */
  getIds(): Set<string> {
    return _savedIds;
  },

  /** Toggle one id and notify all subscribers. */
  toggle(id: string): void {
    const next = new Set(_savedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    _savedIds = next;
    notify();
  },

  /** Subscribe to changes. Returns an unsubscribe function. */
  subscribe(fn: Listener): () => void {
    _listeners.add(fn);
    return () => _listeners.delete(fn);
  },
};