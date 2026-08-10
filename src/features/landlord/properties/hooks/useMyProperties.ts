import { useState, useMemo } from 'react';
import { MOCK_LANDLORD_PROPERTIES } from '../constants/propertyData';
import { LandlordProperty, PropertyStatus } from '../types/property.types';

export function useMyProperties() {
  const [properties, setProperties] = useState<LandlordProperty[]>(MOCK_LANDLORD_PROPERTIES);
  const [activeTab, setActiveTab] = useState<PropertyStatus>('active');

  const filteredProperties = useMemo(
    () => properties.filter((p) => p.status === activeTab),
    [properties, activeTab]
  );

  const handleDelete = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const handleTabChange = (tab: PropertyStatus) => {
    setActiveTab(tab);
  };

  return {
    properties,
    activeTab,
    filteredProperties,
    handleDelete,
    handleTabChange,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}