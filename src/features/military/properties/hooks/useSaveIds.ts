import { useCallback, useMemo } from 'react';
import {
  useGetSavedPropertyIdsQuery,
  useTogglePropertySaveMutation,
} from '../../home/services/homeApi';

/**
 * The signed-in user's saved property ids (server-backed) and a toggle.
 * Shares homeApi's cache, so the home screen, the list, the detail screen
 * and the Saved screen always agree.
 */
export function useSavedIds() {
  const { data, refetch } = useGetSavedPropertyIdsQuery();
  const [toggle] = useTogglePropertySaveMutation();
  const savedIds = useMemo(() => new Set<string>(data ?? []), [data]);
  const toggleSave = useCallback((id: string) => void toggle(id), [toggle]);
  return { savedIds, toggleSave, refetch };
}