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
  HELPFUL_UTILITY_INFORMATION,
  UTILITY_HOME_CATEGORIES,
} from '../constants/utilitiesHomeData';
import { useMemo } from 'react';
import { useGetPcsDashboardQuery } from '../../home/services/homeApi';
import { useUtilityData } from './useUtilityData';
import type {
  RecentUtilityConnection,
  UtilityCurrentProperty,
  UtilityHomeCategory,
} from '../types/utility.types';

const CATEGORY_NAMES: Record<string, string> = {
  electricity: 'Electricity',
  water: 'Water',
  gas: 'Gas',
  internet: 'Internet',
  trash: 'Trash',
  hoa: 'HOA',
};

const shortDate = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

function relativeDay(iso: string): string {
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86400000);
  if (days === 0) return 'today';
  return days > 0 ? `in ${days} day${days === 1 ? '' : 's'}` : `${-days} day${days === -1 ? '' : 's'} ago`;
}

export function useUtilities() {
  const { data: pcs, refetch: refetchPcs } = useGetPcsDashboardQuery();
  const { providers, connections, refetch: refetchUtilityData } = useUtilityData();
  const refetch = useCallback(
    () => Promise.all([refetchPcs(), refetchUtilityData()]),
    [refetchPcs, refetchUtilityData],
  );

  const currentProperty = useMemo<UtilityCurrentProperty>(() => {
    const move = pcs?.move;
    if (!move) {
      return {
        propertyName: 'No move planned yet',
        addressLine1: 'Add your PCS move to see it here',
        addressLine2: '',
        moveInDate: '',
        moveInRelative: '',
        statusLabel: 'Not set',
      };
    }
    const upcoming = new Date(move.moveDate).getTime() > Date.now();
    return {
      propertyName: move.toLocation,
      addressLine1: `Moving from ${move.fromLocation}`,
      addressLine2: '',
      moveInDate: shortDate(move.moveDate),
      moveInRelative: relativeDay(move.moveDate),
      statusLabel: upcoming ? 'Upcoming' : 'Active',
    };
  }, [pcs]);

  const categories = useMemo<UtilityHomeCategory[]>(
    () =>
      UTILITY_HOME_CATEGORIES.map((category) => {
        const forCategory = providers.filter((p) => p.category === category.id);
        const mine = connections.find(
          (c) => c.provider?.type === category.id && (c.status === 'connected' || c.status === 'pending'),
        );
        if (mine) {
          const label = mine.status === 'connected' ? 'Connected' : 'Pending';
          return {
            ...category,
            description: `${label} · ${mine.provider?.displayName ?? ''}`.trim(),
            status: mine.status as 'connected' | 'pending',
            statusLabel: label,
          };
        }
        return {
          ...category,
          description: `${forCategory.length} provider${forCategory.length === 1 ? '' : 's'} available`,
          status: undefined,
          statusLabel: undefined,
        };
      }),
    [providers, connections],
  );

  const recentConnections = useMemo<RecentUtilityConnection[]>(
    () =>
      connections
        .filter((c) => (c.status === 'connected' || c.status === 'pending') && c.provider)
        .sort((a, b) =>
          (b.connectedAt ?? b.updatedAt ?? '').localeCompare(a.connectedAt ?? a.updatedAt ?? ''),
        )
        .slice(0, 5)
        .map((c) => {
          const name = c.provider?.displayName ?? c.provider?.name ?? '';
          return {
            id: c.providerId,
            initials: name
              .split(' ')
              .map((w) => w.charAt(0))
              .join('')
              .slice(0, 2)
              .toUpperCase(),
            name,
            subtitle: `${CATEGORY_NAMES[c.provider?.type ?? ''] ?? ''} · ${shortDate(c.connectedAt ?? c.updatedAt)}`,
            category: (c.provider?.type ?? 'electricity') as RecentUtilityConnection['category'],
            status: c.status as 'connected' | 'pending',
            statusLabel: c.status === 'connected' ? 'Connected' : 'Pending',
          };
        }),
    [connections],
  );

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
    currentProperty,
    categories,
    helpfulInformation:
      HELPFUL_UTILITY_INFORMATION,
    recentConnections,
    refetch,

    handleCategoryPress,

    handleRecentConnectionPress,
  };
}