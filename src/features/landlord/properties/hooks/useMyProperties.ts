import { useState, useMemo, useCallback } from 'react';
import type { LandlordProperty, PropertyStatus, UseMyPropertiesReturn } from '../types/property.types';
import {
  useCreateMyPropertyMutation,
  useDeleteMyPropertyMutation,
  useListMyPropertiesQuery,
  useSetListingStatusMutation,
} from '../services/landlordPropertiesApi';
import { mapLandlordProperty } from '../utils/landlordPropertyMappers';
import { shareProperty } from '../utils/shareProperty';

export function useMyProperties(): UseMyPropertiesReturn {
  const { data, isLoading, error, refetch } = useListMyPropertiesQuery();
  const [deleteProperty] = useDeleteMyPropertyMutation();
  const [createProperty] = useCreateMyPropertyMutation();
  const [setListingStatus] = useSetListingStatusMutation();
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
    async (id: string) => {
      await deleteProperty(id).unwrap();
    },
    [deleteProperty],
  );

  /** A copy is created as a draft with the same details. */
  const handleDuplicate = useCallback(
    async (id: string) => {
      const source = (data?.items ?? []).find((p) => p.id === id);
      if (!source) throw new Error('This listing could not be found.');
      await createProperty({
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
      }).unwrap();
    },
    [data, createProperty],
  );

  const handleShare = useCallback(
    async (id: string) => {
      const p = properties.find((x) => x.id === id);
      if (p) await shareProperty(p);
    },
    [properties],
  );

  /** Marks an approved listing occupied or available again (feeds occupancy / revenue analytics). */
  const handleSetOccupied = useCallback(
    async (id: string, occupied: boolean) => {
      await setListingStatus({ id, listingStatus: occupied ? 'occupied' : 'available' }).unwrap();
    },
    [setListingStatus],
  );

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
    handleSetOccupied,
    refetch: () => refetch(),
  };
}