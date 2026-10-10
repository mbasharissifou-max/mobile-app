import { useSyncExternalStore } from 'react';

/*
| Shared Utility Connection Store
|
| Keeps provider connection state shared between ProvidersScreen and
| ProviderDetailsScreen. The source of truth is the backend: the ids here are
| filled from GET /utility-providers/connections/mine (see hooks/useUtilityData).
*/

type Listener = () => void;

let connectedIds = new Set<string>();
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((listener) => {
    listener();
  });
}

export const utilityConnectionStore = {
  getSnapshot(): Set<string> {
    return connectedIds;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  /** Replace everything with what the server says. */
  replace(ids: Iterable<string>): void {
    connectedIds = new Set(ids);
    notify();
  },
  connect(providerId: string): void {
    if (connectedIds.has(providerId)) return;
    connectedIds = new Set(connectedIds);
    connectedIds.add(providerId);
    notify();
  },
  disconnect(providerId: string): void {
    if (!connectedIds.has(providerId)) return;
    connectedIds = new Set(connectedIds);
    connectedIds.delete(providerId);
    notify();
  },
  isConnected(providerId: string): boolean {
    return connectedIds.has(providerId);
  },
};

export function useUtilityConnection(providerId: string) {
  const ids = useSyncExternalStore(
    utilityConnectionStore.subscribe,
    utilityConnectionStore.getSnapshot,
    utilityConnectionStore.getSnapshot,
  );

  return {
    isConnected: ids.has(providerId),
    connect: () => {
      utilityConnectionStore.connect(providerId);
    },
    disconnect: () => {
      utilityConnectionStore.disconnect(providerId);
    },
  };
}
