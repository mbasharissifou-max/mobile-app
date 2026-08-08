import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'expo-router';
import type { CategoryInfo, UtilityCategory } from '../types/utility.types';
import { UTILITY_CATEGORIES, MOCK_PROVIDERS } from '../constants/utilitiesData';

export function useUtilities() {
  const router = useRouter();
  const [categories, setCategories] = useState<CategoryInfo[]>(UTILITY_CATEGORIES);

  const connectedCount = useMemo(
    () => categories.filter((c) => c.status === 'connected').length,
    [categories]
  );

  const totalCount = categories.length;

  const connectedProviders = useMemo(
    () => MOCK_PROVIDERS.filter((p) => p.isConnected),
    []
  );

  const handleCategoryPress = useCallback(
    (category: UtilityCategory) => {
      router.push(`/(military)/utilities/${category}` as any);
    },
    [router]
  );

  return {
    categories,
    connectedCount,
    totalCount,
    connectedProviders,
    handleCategoryPress,
  };
}