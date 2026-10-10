import { useState, useMemo, useCallback } from 'react';
import type { LandlordProperty, PropertyStatus, UseMyPropertiesReturn } from '../types/property.types';
import {
  useCreateMyPropertyMutation,
  useDeleteMyPropertyMutation,
  useListMyPropertiesQuery,
} from '../services/landlordPropertiesApi';
import { mapLandlordProperty } from '../utils/landlordPropertyMappers';

export function useMyProperties(): UseMyPropertiesReturn {
  const { data, isLoading, error, refetch } = useListMyPropertiesQuery();
  const [deleteProperty] = useDeleteMyPropertyMutation();
  const [createProperty] = useCreateMyPropertyMutation();
  const [activeTab, setActiveTab] = useState<PropertyStatus>('all');

  const properties = useMemo<LandlordProperty[]>(
    () => (data?.items ?? []).map(mapLandlordProperty),
    [data],
  );

  const filteredProperties = useMemo(
    () => (activeTab === 'all' ? properties : properties.filter((p) => p.status === activeTab)),
    [properties, activeTab],
  );

  const handleTabChange = useCallback((tab: PropertyStatus) => setActiveTab(tab), []);

  const handleDelete = useCallback(
    (id: string) => {
      void deleteProperty(id);
    },
    [deleteProperty],
  );

  /** A copy is created as a draft with the same details. */
  const handleDuplicate = useCallback(
    (id: string) => {
      const source = (data?.items ?? []).find((p) => p.id === id);
      if (!source) return;
      void createProperty({
        title: `${source.title} (Copy)`,
        description: source.description ?? undefined,
        propertyType: source.propertyType,
        address: source.address,
        city: source.city,
        state: source.state,
        zip: source.zip ?? '',
        baseRent: source.baseRent,
        beds: source.beds,
        baths: Number(source.baths) || 0,
        sqft: source.sqft ?? undefined,
        amenities: (source.amenities ?? []).map((a) => a.amenity),
      });
    },
    [data, createProperty],
  );

  const handleShare = useCallback((_id: string) => {}, []);

  return {
    properties,
    filteredProperties,
    activeTab,
    loading: isLoading,
    error: error ? 'Could not load your properties' : null,
    handleTabChange,
    handleDelete,
    handleDuplicate,
    handleShare,
    refetch: () => void refetch(),
  };
}
