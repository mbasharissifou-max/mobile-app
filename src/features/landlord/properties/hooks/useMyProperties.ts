// src/features/landlord/properties/hooks/useMyProperties.ts

import { useState, useMemo, useCallback } from 'react';

import {
  MOCK_LANDLORD_PROPERTIES,
} from '../constants/propertyData';

import type {
  LandlordProperty,
  PropertyStatus,
  UseMyPropertiesReturn,
} from '../types/property.types';

export function useMyProperties(): UseMyPropertiesReturn {
  const [properties, setProperties] =
    useState<LandlordProperty[]>(MOCK_LANDLORD_PROPERTIES);

  const [activeTab, setActiveTab] =
    useState<PropertyStatus>('all');

  // -------------------------------------------------------------------------
  // Derived list — 'all' shows everything, otherwise filter by status
  // -------------------------------------------------------------------------
  const filteredProperties = useMemo(
    () =>
      activeTab === 'all'
        ? properties
        : properties.filter((p) => p.status === activeTab),
    [properties, activeTab],
  );

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------
  const handleTabChange = useCallback(
    (tab: PropertyStatus) => setActiveTab(tab),
    [],
  );

  const handleDelete = useCallback((id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleDuplicate = useCallback((id: string) => {
    setProperties((prev) => {
      const source = prev.find((p) => p.id === id);
      if (!source) return prev;

      const copy: LandlordProperty = {
        ...source,
        id:     `${source.id}-copy-${Date.now()}`,
        title:  `${source.title} (Copy)`,
        status: 'draft',
      };

      return [...prev, copy];
    });
  }, []);

  /**
   * In a real app this would open the OS share sheet or copy a deep-link.
   * Here we just expose the handler so the screen can call toast.
   */
  const handleShare = useCallback((_id: string) => {
    // noop — caller decides what to show
  }, []);

  return {
    properties,
    filteredProperties,
    activeTab,
    loading: false,
    error: null,
    handleTabChange,
    handleDelete,
    handleDuplicate,
    handleShare,
    refetch: () => {},
  };
}
