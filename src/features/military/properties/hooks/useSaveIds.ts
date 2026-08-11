// src/features/military/properties/hooks/useSavedIds.ts
import { useState, useEffect, useCallback } from 'react';
import { savedStore } from '../store/saveStore';

/**
 * Returns the shared set of saved property IDs and a stable toggle function.
 * Every component using this hook re-renders when any screen toggles a save,
 * because they all share the same savedStore singleton.
 */
export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<Set<string>>(() =>
    savedStore.getIds()
  );

  useEffect(() => {
    // Re-render this component whenever the store changes.
    const unsubscribe = savedStore.subscribe(() => {
      setSavedIds(new Set(savedStore.getIds()));
    });
    return unsubscribe;
  }, []);

  const toggleSave = useCallback((id: string) => {
    savedStore.toggle(id);
  }, []);

  return { savedIds, toggleSave };
}