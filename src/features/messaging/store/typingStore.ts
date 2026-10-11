// Tiny external store: who is typing in which conversation (expires by itself).
import { useSyncExternalStore } from 'react';

const TYPING_TTL_MS = 6000;
const typing = new Map<string, Map<string, ReturnType<typeof setTimeout>>>();
const listeners = new Set<() => void>();
let version = 0;

function emit() {
  version++;
  listeners.forEach((l) => l());
}

export function setTyping(conversationId: string, userId: string, isTyping: boolean) {
  let users = typing.get(conversationId);
  if (!users) {
    users = new Map();
    typing.set(conversationId, users);
  }
  const existing = users.get(userId);
  if (existing) clearTimeout(existing);

  if (isTyping) {
    users.set(
      userId,
      setTimeout(() => setTyping(conversationId, userId, false), TYPING_TTL_MS),
    );
  } else {
    users.delete(userId);
  }
  emit();
}

export function clearAllTyping() {
  typing.forEach((users) => users.forEach((t) => clearTimeout(t)));
  typing.clear();
  emit();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

/** true while someone else is typing in this conversation. */
export function useIsTyping(conversationId?: string): boolean {
  useSyncExternalStore(subscribe, () => version);
  if (!conversationId) return false;
  return (typing.get(conversationId)?.size ?? 0) > 0;
}
