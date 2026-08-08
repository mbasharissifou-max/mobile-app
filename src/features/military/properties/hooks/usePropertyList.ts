import { useState, useMemo, useCallback } from 'react';
import type { Property, PropertyFilter } from '../types/property.types';
import { MOCK_PROPERTIES } from '../constants/propertyData';
import { useDebounce } from '@/shared/hooks/useDebounce';

export function usePropertyList() {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(MOCK_PROPERTIES.filter((p) => p.isSaved).map((p) => p.id))
  );
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredProperties = useMemo(() => {
    let result = properties.map((p) => ({
      ...p,
      isSaved: savedIds.has(p.id),
    }));

    // Apply search filter
    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query)
      );
    }

    // Apply category filter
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
  }, [properties, activeFilter, debouncedSearch, savedIds]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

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