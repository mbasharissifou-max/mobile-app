import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  EmptyState,
} from '@/shared/components/ui/EmptyState';

import {
  colors,
} from '@/shared/theme/colors';

import {
  ProviderCard,
} from '../components/ProviderCard';

import {
  UtilitiesHeader,
} from '../components/UtilitiesHeader';

import {
  UtilityCategorySummaryCard,
} from '../components/UtilityCategorySummaryCard';

import {
  useProviders,
} from '../hooks/useProviders';

import type {
  Provider,
  UtilityCategory,
} from '../types/utility.types';

const CATEGORY_NAMES: Record<
  UtilityCategory,
  string
> = {
  electricity: 'Electricity Providers',
  gas: 'Gas Providers',
  water: 'Water Providers',
  internet: 'Internet Providers',
  trash: 'Trash Providers',
  hoa: 'HOA Providers',
};

function isUtilityCategory(
  value: string | undefined
): value is UtilityCategory {
  return (
    value === 'electricity' ||
    value === 'gas' ||
    value === 'water' ||
    value === 'internet' ||
    value === 'trash' ||
    value === 'hoa'
  );
}

export default function ProvidersScreen() {
  const router = useRouter();

  const params =
    useLocalSearchParams<{
      category?: string | string[];
    }>();

  /*
   * Expo Router can occasionally provide arrays.
   * Normalize it first.
   */
  const routeCategory =
    Array.isArray(params.category)
      ? params.category[0]
      : params.category;

  /*
   * Validate BEFORE using it in CATEGORY_SUMMARIES.
   */
  const validCategory =
    isUtilityCategory(routeCategory)
      ? routeCategory
      : null;

  /*
   * Hooks cannot be called conditionally,
   * so use a safe category for the hook.
   */
  const safeCategory: UtilityCategory =
    validCategory ?? 'electricity';

  const {
    providers,
    searchQuery,
    setSearchQuery,
    handleConnect,
    refetch,
  } = useProviders(safeCategory);
  const { refreshControl } = usePullToRefresh(refetch);

  /*
   * If a wrong route ever reaches this screen,
   * show a safe screen instead of crashing.
   */
  if (!validCategory) {
    return (
      <ScreenWrapper
        paddingHorizontal={0}
        safeTop={false}
        safeBottom={false}
      >
        <View style={styles.headerContainer}>
          <UtilitiesHeader title="Utilities" />
        </View>

        <View style={styles.invalidContainer}>
          <Ionicons
            name="warning-outline"
            size={38}
            color={colors.textSecondary}
          />

          <Text style={styles.invalidTitle}>
            Utility category not found
          </Text>

          <Text style={styles.invalidText}>
            Please go back and select a valid utility category.
          </Text>
        </View>
      </ScreenWrapper>
    );
  }

  const title =
    CATEGORY_NAMES[validCategory];

  /*
   * Tap provider ROW → details.
   */
  const handleProviderPress = (
    provider: Provider
  ) => {
    router.push({
      pathname:
        '/(military)/utilities/provider-details/[id]',

      params: {
        id: provider.id,

        /*
         * Carry current connection state
         * into details.
         */
        connected:
          provider.isConnected
            ? '1'
            : '0',
      },
    } as any);
  };

  const renderItem = ({
    item,
  }: {
    item: Provider;
  }) => (
    <ProviderCard
      provider={item}

      onPress={() =>
        handleProviderPress(item)
      }

      onConnect={() =>
        handleConnect(item.id)
      }
    />
  );

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      {/* Header */}
      <View style={styles.headerContainer}>
        <UtilitiesHeader
          title={title}
        />
      </View>

      {/* Category Summary */}
      <View style={styles.summaryContainer}>
        <UtilityCategorySummaryCard
          category={validCategory}
        />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={18}
            color={colors.textSecondary}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search providers..."
            placeholderTextColor={
              colors.textSecondary
            }
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Providers */}
      {providers.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="flash-outline"
            title="No providers found"
            subtitle="Try adjusting your search"
          />
        </View>
      ) : (
        <FlatList
          data={providers}
          refreshControl={refreshControl}

          keyExtractor={(item) =>
            item.id
          }

          renderItem={renderItem}

          contentContainerStyle={
            styles.listContent
          }

          showsVerticalScrollIndicator={
            false
          }

          keyboardShouldPersistTaps="handled"

          ItemSeparatorComponent={() => (
            <View
              style={styles.separator}
            />
          )}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  summaryContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: colors.surfaceWarm,

    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',

    borderRadius: 14,

    paddingHorizontal: 12,

    height: 44,

    gap: 8,
  },

  searchInput: {
    flex: 1,

    fontSize: 14,
    fontFamily: 'Inter_400Regular',

    color: colors.textPrimary,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  separator: {
    height: 10,
  },

  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },

  invalidContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 30,

    gap: 8,
  },

  invalidTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: colors.textPrimary,
    textAlign: 'center',
  },

  invalidText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});