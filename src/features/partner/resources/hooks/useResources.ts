import { useState, useMemo } from 'react';
import { useListPartnerResourcesQuery, useDeletePartnerResourceMutation } from '../services/partnerResourcesApi';
import { mapPartnerResource } from './resourceMappers';

export function useResources() {
  const { data, isLoading, error, refetch } = useListPartnerResourcesQuery();
  const [deleteMutation, { isLoading: deleting }] = useDeletePartnerResourceMutation();
  const deleteResource = async (id: string) => {
    await deleteMutation(id).unwrap();
  };
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const resources = useMemo(() => (data?.items ?? []).map(mapPartnerResource), [data]);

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
    loading: isLoading,
    deleteResource,
    deleting,
    error: error ? 'Could not load resources' : (null as string | null),
    refetch: () => refetch(),
  };
}
