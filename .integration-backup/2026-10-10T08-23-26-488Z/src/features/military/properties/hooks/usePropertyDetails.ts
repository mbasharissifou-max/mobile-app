import { useState, useMemo } from 'react';
import { useSavedIds } from './useSaveIds';
import { useGetPropertyQuery } from '../services/propertiesApi';
import { mapProperty } from '../utils/propertyMappers';

export function usePropertyDetails(id: string) {
  const { savedIds, toggleSave: toggleSaved } = useSavedIds();
  const [isExpanded, setIsExpanded] = useState(false);
  const { data } = useGetPropertyQuery(id, { skip: !id });

  const property = useMemo(
    () => (data ? mapProperty(data, savedIds.has(data.id)) : null),
    [data, savedIds],
  );
  const isSaved = property ? savedIds.has(property.id) : false;

  const toggleSave = () => {
    if (!property) return;
    toggleSaved(property.id);
  };
  const toggleExpanded = () => setIsExpanded((prev) => !prev);

  return { property, isSaved, toggleSave, isExpanded, toggleExpanded };
}
