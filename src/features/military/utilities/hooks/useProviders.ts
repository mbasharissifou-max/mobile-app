import {
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

import type {
  UtilityCategory,
} from '../types/utility.types';

import { useUtilityData } from './useUtilityData';

import {
  utilityConnectionStore,
} from '../store/utilityConnectionStore';

import {
  useToast,
} from '@/shared/hooks/useToast';

export function useProviders(
  category: UtilityCategory
) {
  const toast = useToast();

  const [searchQuery, setSearchQuery] =
    useState('');
  const { providers: allProviders, connect, refetch } = useUtilityData();

  /*
  |--------------------------------------------------------------------------
  | Shared connection state
  |--------------------------------------------------------------------------
  */

  const connectedIds =
    useSyncExternalStore(
      utilityConnectionStore.subscribe,
      utilityConnectionStore.getSnapshot,
      utilityConnectionStore.getSnapshot
    );

  /*
  |--------------------------------------------------------------------------
  | Providers for selected category
  |--------------------------------------------------------------------------
  */

  const providers = useMemo(() => {
    return allProviders
      .filter(
        (provider) =>
          provider.category === category
      )
      .map((provider) => ({
        ...provider,

        isConnected:
          connectedIds.has(provider.id),
      }));
  }, [allProviders, category, connectedIds]);

  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  const filteredProviders =
    useMemo(() => {
      const query =
        searchQuery
          .trim()
          .toLowerCase();

      if (!query) {
        return providers;
      }

      return providers.filter(
        (provider) =>
          provider.name
            .toLowerCase()
            .includes(query) ||
          provider.coverageArea
            .toLowerCase()
            .includes(query)
      );
    }, [
      providers,
      searchQuery,
    ]);

  /*
  |--------------------------------------------------------------------------
  | Connect
  |--------------------------------------------------------------------------
  */

  const handleConnect =
    useCallback(
      (providerId: string) => {
        if (
          utilityConnectionStore.isConnected(
            providerId
          )
        ) {
          toast.info(
            'Already connected'
          );

          return;
        }

        toast.info(
          'Connecting...'
        );

        connect(providerId)
          .then(() => {
            toast.success('Service connected!');
          })
          .catch(() => {
            toast.error('Could not connect', 'Please try again.');
          });
      },
      [toast, connect]
    );

  return {
    providers:
      filteredProviders,

    searchQuery,
    setSearchQuery,

    handleConnect,

    refetch,
  };
}