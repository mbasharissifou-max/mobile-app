import { useState, useMemo } from 'react';
import { MOCK_PROPERTIES } from '../constants/propertyData';
import type { Property } from '../types/property.types';

export function usePropertyDetails(id: string) {
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(MOCK_PROPERTIES.filter((p) => p.isSaved).map((p) => p.id))
  );
  const [isExpanded, setIsExpanded] = useState(false);

  const property = useMemo(() => {
    return MOCK_PROPERTIES.find((p) => p.id === id) || null;
  }, [id]);

  const isSaved = property ? savedIds.has(property.id) : false;

  const toggleSave = () => {
    if (!property) return;
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(property.id)) {
        next.delete(property.id);
      } else {
        next.add(property.id);
      }
      return next;
    });
  };

  const toggleExpanded = () => {
    setIsExpanded((prev) => !prev);
  };

  return {
    property,
    isSaved,
    toggleSave,
    isExpanded,
    toggleExpanded,
  };
}