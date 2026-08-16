import {
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

import type {
  UtilityCategory,
} from '../types/utility.types';

import {
  MOCK_PROVIDERS,
} from '../constants/utilitiesData';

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
    return MOCK_PROVIDERS
      .filter(
        (provider) =>
          provider.category === category
      )
      .map((provider) => ({
        ...provider,

        isConnected:
          connectedIds.has(provider.id),
      }));
  }, [category, connectedIds]);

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

        setTimeout(() => {
          utilityConnectionStore.connect(
            providerId
          );

          toast.success(
            'Service connected!'
          );
        }, 1500);
      },
      [toast]
    );

  return {
    providers:
      filteredProviders,

    searchQuery,
    setSearchQuery,

    handleConnect,
  };
}