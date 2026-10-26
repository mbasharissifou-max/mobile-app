import { useCallback, useEffect, useMemo } from 'react';
import type { Provider, UtilityCategory } from '../types/utility.types';
import {
  useConnectUtilityProviderMutation,
  useGetMyUtilityConnectionsQuery,
  useListUtilityProvidersQuery,
  type ApiUtilityProvider,
} from '../services/utilityApi';
import { utilityConnectionStore } from '../store/utilityConnectionStore';
import { useAuth } from '@/shared/context/AuthContext';
import { servesState, stateCodeFrom } from '@/shared/utils/usStates';

const CATEGORIES: UtilityCategory[] = ['electricity', 'water', 'gas', 'internet', 'trash', 'hoa'];

export function mapProvider(p: ApiUtilityProvider): Provider {
  return {
    id: p.id,
    name: p.displayName || p.name,
    category: (CATEGORIES.includes(p.type as UtilityCategory) ? p.type : 'electricity') as UtilityCategory,
    rating: Number(p.rating) || 0,
    reviewCount: p.reviewCount ?? 0,
    priceRange: 'Contact provider',
    coverageArea: p.coverageArea ?? 'Check availability',
    isConnected: false,
  };
}

/** Providers from the backend plus the user's connections, kept in the shared store. */
export function useUtilityData() {
  const providersQuery = useListUtilityProvidersQuery();
  const connectionsQuery = useGetMyUtilityConnectionsQuery();
  const { user } = useAuth();
  // Only providers that serve the state the family is moving to.
  const destinationState = stateCodeFrom(user?.militaryProfile?.destinationCity);
  const providerData = providersQuery.data;
  const connections = connectionsQuery.data;
  const [connectProvider] = useConnectUtilityProviderMutation();

  useEffect(() => {
    if (!connections) return;
    utilityConnectionStore.replace(
      connections.filter((c) => c.status === 'connected').map((c) => c.providerId),
    );
  }, [connections]);

  const providers = useMemo(
    () =>
      (providerData?.items ?? [])
        .filter((p) => p.status === 'active' && servesState(p, destinationState))
        .map(mapProvider),
    [providerData, destinationState],
  );

  /** Saves the connection on the server, then updates the shared store. */
  const connect = useCallback(
    async (providerId: string) => {
      await connectProvider({ providerId, status: 'connected' }).unwrap();
      utilityConnectionStore.connect(providerId);
    },
    [connectProvider],
  );

  const refetch = useCallback(
    () => Promise.all([providersQuery.refetch(), connectionsQuery.refetch()]),
    [providersQuery, connectionsQuery],
  );

  return { providers, connections: connections ?? [], connect, refetch };
}