// src/features/military/properties/hooks/usePropertyList.ts
import { useState, useMemo, useCallback } from 'react';
import type { PropertyFilter } from '../types/property.types';
import { MOCK_PROPERTIES } from '../constants/propertyData';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSavedIds } from './useSaveIds';
export function usePropertyList() {
  const { savedIds, toggleSave } = useSavedIds(); // ← shared across all screens
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredProperties = useMemo(() => {
    let result = MOCK_PROPERTIES.map((p) => ({
      ...p,
      isSaved: savedIds.has(p.id),
    }));

    // Search filter
    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query)
      );
    }

    // Category filter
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
  }, [savedIds, activeFilter, debouncedSearch]);

  const handleToggleSave = useCallback(
    (id: string) => toggleSave(id),
    [toggleSave]
  );

  const handleFilterChange = useCallback((filter: PropertyFilter) => {
    setActiveFilter(filter);
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  return {
    properties: filteredProperties,
    activeFilter,
    searchQuery,
    loading,
    handleToggleSave,
    handleFilterChange,
    handleSearch,
  };
}