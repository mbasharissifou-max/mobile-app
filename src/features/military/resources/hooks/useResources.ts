import { useState, useMemo, useCallback } from 'react';
import type { Resource, ResourceCategory } from '../types/resource.types';
import { MOCK_RESOURCES } from '../constants/resourcesData';

export function useResources() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>('schools');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    let result = MOCK_RESOURCES.filter((r) => r.category === activeCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.address.toLowerCase().includes(query)
      );
    }

    return result.sort((a, b) => a.distance - b.distance);
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = useCallback((category: ResourceCategory) => {
    setActiveCategory(category);
    setSearchQuery('');
  }, []);

  return {
    resources: filteredResources,
    activeCategory,
    searchQuery,
    setSearchQuery,
    handleCategoryChange,
  };
}