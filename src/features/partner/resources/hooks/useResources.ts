// src/features/partner/resources/hooks/useResources.ts
import { useState, useMemo } from 'react';
import { MOCK_RESOURCES } from '../constants/resourcesData';
import { PartnerResource } from '../types/resource.types';

export function useResources() {
  const [resources] = useState<PartnerResource[]>(MOCK_RESOURCES);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    let list = resources;
    if (activeCategory !== 'All') {
      list = list.filter((r) => r.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.address.toLowerCase().includes(q),
      );
    }
    return list;
  }, [resources, activeCategory, searchQuery]);

  return {
    resources: filteredResources,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}