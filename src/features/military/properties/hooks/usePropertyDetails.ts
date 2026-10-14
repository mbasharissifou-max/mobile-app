import { useState, useMemo } from 'react';
import { useSavedIds } from './useSaveIds';
import { useGetPropertyQuery } from '../services/propertiesApi';
import { mapProperty } from '../utils/propertyMappers';

export function usePropertyDetails(id: string) {
  const { savedIds, toggleSave: toggleSaved, refetch: refetchSaved } = useSavedIds();
  const [isExpanded, setIsExpanded] = useState(false);
  const { data, isError, refetch: refetchProperty } = useGetPropertyQuery(id, { skip: !id });
  // True until the first response (or error) arrives, so the screen can show a
  // skeleton instead of "Property not found" while the request is in flight.
  const loading = Boolean(id) && !data && !isError;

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

  const refetch = () => Promise.all([refetchProperty(), refetchSaved()]);

  return { property, loading, isSaved, toggleSave, isExpanded, toggleExpanded, refetch };
}