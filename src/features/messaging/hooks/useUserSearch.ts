import { useCallback, useRef, useState } from 'react';
import { useLazySearchUsersQuery } from '../services/messagingApi';

export function useUserSearch(roleFilter?: string) {
  const [query, setQuery] = useState('');
  const [trigger, { data, isFetching }] = useLazySearchUsersQuery();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onQueryChange = useCallback(
    (text: string) => {
      setQuery(text);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (text.trim().length < 2) return;
      timerRef.current = setTimeout(() => {
        trigger({ query: text.trim(), role: roleFilter });
      }, 300);
    },
    [trigger, roleFilter],
  );

  return {
    query,
    onQueryChange,
    results: query.trim().length >= 2 ? data ?? [] : [],
    isSearching: isFetching,
  };
}