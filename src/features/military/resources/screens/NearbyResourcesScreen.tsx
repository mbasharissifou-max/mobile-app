import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Linking,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { BackButton } from '@/shared/components/ui/BackButton';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { GlassCard } from '@/features/military/utilities/components/GlassCard';
import { useResources } from '../hooks/useResources';
import { CategoryTabs } from '../components/CategoryTabs';
import { ResourceCard } from '../components/ResourceCard';
import { colors } from '@/shared/theme/colors';
import type { Resource } from '../types/resource.types';

export default function NearbyResourcesScreen() {
  const router = useRouter();
  const {
    resources,
    activeCategory,
    searchQuery,
    setSearchQuery,
    handleCategoryChange,
    isSearchingNearby,
    locationStatus,
    nearLabel,
    canSwitchLocation,
    useMyLocation,
    setUseMyLocation,
    refetch,
  } = useResources();
  const { refreshControl } = usePullToRefresh(refetch);

  const handleResourcePress = (resource: Resource) => {
    // Places found near you have no detail page — open them in Maps instead.
    if (resource.id.startsWith('nearby:')) {
      Linking.openURL(`https://maps.google.com/?q=${resource.lat},${resource.lng}`).catch(() => {});
      return;
    }
    router.push(`/(military)/resources/${resource.id}` as any);
  };

  const handleNavigate = (resource: Resource) => {
    const url = `https://maps.google.com/?q=${resource.lat},${resource.lng}`;
    Linking.openURL(url).catch(() => {});
  };

  const renderItem = ({ item }: { item: Resource }) => (
    <ResourceCard
      resource={item}
      onPress={() => handleResourcePress(item)}
      onNavigate={() => handleNavigate(item)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Nearby Resources</Text>
        <View style={styles.headerSpacer} />
      </View>

      {canSwitchLocation ? (
        <Pressable style={styles.nearRow} onPress={() => setUseMyLocation(!useMyLocation)}>
          <Ionicons name={nearLabel ? 'flag' : 'locate'} size={15} color={colors.primary} />
          <Text style={styles.nearText} numberOfLines={1}>
            {nearLabel ? `Near ${nearLabel}` : 'Near your current location'}
          </Text>
          <Text style={styles.nearAction}>{nearLabel ? 'Use my location' : 'Use my destination'}</Text>
        </Pressable>
      ) : null}

      {/* Search */}
      <View style={styles.searchContainer}>
        <GlassCard style={styles.searchBar}>
          <Ionicons name="search" size={15} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search nearby places..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </GlassCard>
      </View>

      {/* Category Grid */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* Resource List */}
      {resources.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="location-outline"
            title={isSearchingNearby ? 'Searching near you…' : 'No resources found'}
            subtitle={
              locationStatus === 'denied'
                ? 'Allow location access to see places near you, or set a destination in your profile'
                : 'Try a different category or search'
            }
          />
        </View>
      ) : (
        <FlatList
          data={resources}
          refreshControl={refreshControl}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: 12,
    paddingHorizontal: 20,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.425,
    color: colors.primary,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 36,
  },
  nearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(22, 59, 115, 0.07)',
  },
  nearText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  nearAction: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primaryLight,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  separator: {
    height: 16,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});