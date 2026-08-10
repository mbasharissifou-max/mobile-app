import { useState, useMemo } from 'react';
import { MOCK_RESOURCES } from '../constants/resourcesData';
import { PartnerResource } from '../types/resource.types';

export function useResources() {
  const [resources] = useState<PartnerResource[]>(MOCK_RESOURCES);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredResources = useMemo(() => {
    if (activeCategory === 'All') return resources;
    return resources.filter((r) => r.category === activeCategory);
  }, [resources, activeCategory]);

  return {
    resources: filteredResources,
    activeCategory,
    setActiveCategory,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}