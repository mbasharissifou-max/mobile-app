import { useState, useMemo, useCallback } from 'react';
import type { Provider, UtilityCategory } from '../types/utility.types';
import { MOCK_PROVIDERS } from '../constants/utilitiesData';
import { useToast } from '@/shared/hooks/useToast';

export function useProviders(category: UtilityCategory) {
  const toast = useToast();
  const [providers, setProviders] = useState<Provider[]>(
    () => MOCK_PROVIDERS.filter((p) => p.category === category)
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProviders = useMemo(() => {
    if (!searchQuery.trim()) return providers;
    const query = searchQuery.toLowerCase();
    return providers.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.coverageArea.toLowerCase().includes(query)
    );
  }, [providers, searchQuery]);

  const handleConnect = useCallback(
    (providerId: string) => {
      toast.info('Connecting...');
      setTimeout(() => {
        setProviders((prev) =>
          prev.map((p) =>
            p.id === providerId ? { ...p, isConnected: true } : p
          )
        );
        toast.success('Service connected!');
      }, 1500);
    },
    [toast]
  );

  return {
    providers: filteredProviders,
    searchQuery,
    setSearchQuery,
    handleConnect,
  };
}