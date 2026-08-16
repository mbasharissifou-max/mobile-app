import { useSyncExternalStore } from 'react';

import { MOCK_PROVIDERS } from '../constants/utilitiesData';

/*
|--------------------------------------------------------------------------
| Shared Utility Connection Store
|--------------------------------------------------------------------------
|
| This keeps provider connection state shared between:
|
| 1. ProvidersScreen
| 2. ProviderDetailsScreen
|
| So if the user connects from either screen, both screens update.
|
*/

type Listener = () => void;

let connectedIds = new Set<string>(
  MOCK_PROVIDERS
    .filter((provider) => provider.isConnected)
    .map((provider) => provider.id)
);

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

  connect(providerId: string): void {
    if (connectedIds.has(providerId)) {
      return;
    }

    connectedIds = new Set(connectedIds);
    connectedIds.add(providerId);

    notify();
  },

  disconnect(providerId: string): void {
    if (!connectedIds.has(providerId)) {
      return;
    }

    connectedIds = new Set(connectedIds);
    connectedIds.delete(providerId);

    notify();
  },

  isConnected(providerId: string): boolean {
    return connectedIds.has(providerId);
  },
};

export function useUtilityConnection(
  providerId: string
) {
  const ids = useSyncExternalStore(
    utilityConnectionStore.subscribe,
    utilityConnectionStore.getSnapshot,
    utilityConnectionStore.getSnapshot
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