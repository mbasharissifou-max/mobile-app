import { useState, useMemo, useCallback } from 'react';
import type { Resource, ResourceCategory } from '../types/resource.types';
import { useListResourcesQuery, type ApiResource } from '../services/resourcesApi';

const CATEGORIES: ResourceCategory[] = ['schools', 'hospitals', 'hotels', 'childcare', 'storage', 'emergency'];

export function mapResource(r: ApiResource): Resource {
  const category = CATEGORIES.includes(r.category as ResourceCategory)
    ? (r.category as ResourceCategory)
    : 'emergency';
  return {
    id: r.id,
    name: r.name,
    category,
    address: r.address ?? '',
    phone: r.phone ?? '',
    website: r.website ?? undefined,
    hours: r.hours ?? '',
    // The backend doesn't know where the user is, so there is no distance.
    // (The cards show "National" for 0.)
    distance: 0,
    lat: Number(r.lat) || 0,
    lng: Number(r.lng) || 0,
    description: r.description ?? '',
  };
}

export function useResources() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>('schools');
  const [searchQuery, setSearchQuery] = useState('');
  const { data } = useListResourcesQuery();

  const filteredResources = useMemo(() => {
    let result = (data?.items ?? [])
      .filter((r) => r.category === activeCategory)
      .map(mapResource);
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) => r.name.toLowerCase().includes(query) || r.address.toLowerCase().includes(query),
      );
    }
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [data, activeCategory, searchQuery]);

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
