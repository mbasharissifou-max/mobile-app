import { useState, useMemo, useCallback } from 'react';
import type { PropertyFilter } from '../types/property.types';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSavedIds } from './useSaveIds';
import { useBrowsePropertiesQuery } from '../services/propertiesApi';
import { mapProperty } from '../utils/propertyMappers';

export function usePropertyList() {
  const { savedIds, toggleSave, refetch: refetchSaved } = useSavedIds();
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { data, isLoading, refetch: refetchBrowse } = useBrowsePropertiesQuery();
  const refetch = () => Promise.all([refetchBrowse(), refetchSaved()]);

  const filteredProperties = useMemo(() => {
    let result = (data?.items ?? []).map((p) => mapProperty(p, savedIds.has(p.id)));

    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(query) || p.location.toLowerCase().includes(query),
      );
    }

    switch (activeFilter) {
      case 'verified':
        result = result.filter((p) => p.verified);
        break;
      case 'pet_friendly':
        result = result.filter((p) => p.petFriendly);
        break;
      case 'furnished':
        result = result.filter((p) => p.furnished);
        break;
      case 'available':
        result = result.filter((p) => p.availableFrom === 'Available Now');
        break;
      default:
        break;
    }
    return result;
  }, [data, savedIds, activeFilter, debouncedSearch]);

  const handleToggleSave = useCallback((id: string) => toggleSave(id), [toggleSave]);
  const handleFilterChange = useCallback((filter: PropertyFilter) => setActiveFilter(filter), []);
  const handleSearch = useCallback((query: string) => setSearchQuery(query), []);

  return {
    properties: filteredProperties,
    activeFilter,
    searchQuery,
    loading: isLoading,
    refetch,
    handleToggleSave,
    handleFilterChange,
    handleSearch,
  };
}