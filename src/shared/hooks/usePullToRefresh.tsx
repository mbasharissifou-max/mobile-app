// Shared pull-to-refresh helper.
//
// Usage:
//   const { refreshControl } = usePullToRefresh(refetch);   // or [refetchA, refetchB]
//   <ScrollView refreshControl={refreshControl}> ... </ScrollView>
//   <FlatList   refreshControl={refreshControl} ... />
//
// Pass any function (or list of functions) that returns a promise / void —
// typically RTK Query `refetch` handlers. Failures are swallowed so a flaky
// network never leaves the spinner stuck.

import React, { useCallback, useRef, useState } from 'react';
import { RefreshControl } from 'react-native';
import { colors } from '../theme/colors';

type Refetcher = () => unknown | Promise<unknown>;

export function usePullToRefresh(refetchers: Refetcher | Refetcher[]) {
  const [refreshing, setRefreshing] = useState(false);

  // Always call the latest handlers without re-creating onRefresh each render.
  const ref = useRef<Refetcher[]>([]);
  ref.current = Array.isArray(refetchers) ? refetchers : [refetchers];

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      // `.then(fn)` also turns a synchronous throw into a rejection.
      await Promise.allSettled(ref.current.map((fn) => Promise.resolve().then(fn)));
    } finally {
      setRefreshing(false);
    }
  }, []);

  const refreshControl = (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor={colors.primary}
      colors={[colors.primary]}
    />
  );

  return { refreshing, onRefresh, refreshControl };
}
