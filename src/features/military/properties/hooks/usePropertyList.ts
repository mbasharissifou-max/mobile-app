import { useState, useMemo, useCallback } from 'react';
import type { PropertyFilter } from '../types/property.types';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSavedIds } from './useSaveIds';
import { useBrowsePropertiesQuery, type BrowseArgs } from '../services/propertiesApi';
import { mapProperty } from '../utils/propertyMappers';
import { useDestination } from '../../destination/useDestination';

const PAGE_SIZE = 20;

export function usePropertyList() {
  const { savedIds, toggleSave, refetch: refetchSaved } = useSavedIds();
  const destination = useDestination();
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  // Destination-first: homes are filtered to the family's destination unless
  // they explicitly widen the search.
  const [anywhere, setAnywhere] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const debouncedSearch = useDebounce(searchQuery, 300);

  const usingDestination = destination.hasDestination && !anywhere;

  // Everything the server can filter is filtered on the server; only the
  // "verified" and "available now" chips (derived fields) are applied locally.
  const args = useMemo<BrowseArgs>(
    () => ({
      pageSize: limit,
      search: debouncedSearch.trim() || undefined,
      city: usingDestination && destination.city ? destination.city : undefined,
      petFriendly: activeFilter === 'pet_friendly' ? true : undefined,
      furnished: activeFilter === 'furnished' ? true : undefined,
    }),
    [limit, debouncedSearch, usingDestination, destination.city, activeFilter],
  );

  // Wait for the profile so we never flash the nationwide list first.
  const { data, isLoading, isFetching, refetch: refetchBrowse } = useBrowsePropertiesQuery(args, {
    skip: destination.loading,
  });
  const refetch = () => Promise.all([refetchBrowse(), refetchSaved()]);

  const properties = useMemo(() => {
    let result = (data?.items ?? []).map((p) => mapProperty(p, savedIds.has(p.id)));
    if (activeFilter === 'verified') result = result.filter((p) => p.verified);
    else if (activeFilter === 'available') result = result.filter((p) => p.availableFrom === 'Available Now');
    return result;
  }, [data, savedIds, activeFilter]);

  const total = data?.total ?? 0;
  const hasMore = (data?.items.length ?? 0) < total;
  const loadMore = useCallback(() => {
    if (hasMore && !isFetching) setLimit((n) => n + PAGE_SIZE);
  }, [hasMore, isFetching]);

  const handleToggleSave = useCallback((id: string) => toggleSave(id), [toggleSave]);
  const handleFilterChange = useCallback((filter: PropertyFilter) => {
    setActiveFilter(filter);
    setLimit(PAGE_SIZE);
  }, []);
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setLimit(PAGE_SIZE);
  }, []);
  const handleAnywhere = useCallback((value: boolean) => {
    setAnywhere(value);
    setLimit(PAGE_SIZE);
  }, []);

  return {
    properties,
    activeFilter,
    searchQuery,
    loading: isLoading || destination.loading,
    refetch,
    handleToggleSave,
    handleFilterChange,
    handleSearch,
    // destination-first
    hasDestination: destination.hasDestination,
    destinationLabel: destination.label,
    usingDestination,
    setAnywhere: handleAnywhere,
    // paging
    hasMore,
    loadMore,
    loadingMore: isFetching && !isLoading,
  };
}
