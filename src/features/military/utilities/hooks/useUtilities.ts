import {
  useCallback,
} from 'react';

import {
  useRouter,
} from 'expo-router';

import type {
  UtilityCategory,
} from '../types/utility.types';

import {
  CURRENT_UTILITY_PROPERTY,
  HELPFUL_UTILITY_INFORMATION,
  RECENT_UTILITY_CONNECTIONS,
  UTILITY_HOME_CATEGORIES,
} from '../constants/utilitiesHomeData';

export function useUtilities() {
  const router =
    useRouter();

  const openUtilityCategory =
    useCallback(
      (
        category:
          UtilityCategory
      ) => {
        router.push(
          `/(military)/utilities/${category}` as any
        );
      },
      [router]
    );

  /*
   * Quick Categories
   */
  const handleCategoryPress =
    useCallback(
      (
        category:
          UtilityCategory
      ) => {
        openUtilityCategory(
          category
        );
      },
      [openUtilityCategory]
    );

  /*
   * Recently Connected
   *
   * Uses the same existing
   * category provider route.
   */
  const handleRecentConnectionPress =
    useCallback(
      (
        category:
          UtilityCategory
      ) => {
        openUtilityCategory(
          category
        );
      },
      [openUtilityCategory]
    );

  return {
    currentProperty:
      CURRENT_UTILITY_PROPERTY,

    categories:
      UTILITY_HOME_CATEGORIES,

    helpfulInformation:
      HELPFUL_UTILITY_INFORMATION,

    recentConnections:
      RECENT_UTILITY_CONNECTIONS,

    handleCategoryPress,

    handleRecentConnectionPress,
  };
}