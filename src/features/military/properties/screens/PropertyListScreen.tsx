import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { usePropertyList } from '../hooks/usePropertyList';
import { PropertySearchBar } from '../components/PropertySearchBar';
import { PropertyFilterChips } from '../components/PropertyFilterChips';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyCardSkeleton } from '../components/PropertyCard.skeleton';
import type { Property } from '../types/property.types';

export default function PropertyListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    properties,
    activeFilter,
    searchQuery,
    loading,
    refetch,
    handleToggleSave,
    handleFilterChange,
    handleSearch,
    hasDestination,
    destinationLabel,
    usingDestination,
    setAnywhere,
    hasMore,
    loadMore,
    loadingMore,
  } = usePropertyList();
  const { refreshControl } = usePullToRefresh(refetch);

  const handlePropertyPress = (property: Property) => {
    router.push(`/(military)/properties/property-detail/${property.id}` as any);
  };

  const renderItem = ({ item }: { item: Property }) => (
    <PropertyCard
      property={item}
      onSave={() => handleToggleSave(item.id)}
      onPress={() => handlePropertyPress(item)}
    />
  );

  const ListHeader = (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <View style={styles.topBar}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#364153" />
        </Pressable>
        <Text style={styles.title}>Find Housing</Text>
        <View style={{ width: 36 }} />
      </View>
      <View style={styles.searchWrapper}>
        <PropertySearchBar value={searchQuery} onChangeText={handleSearch} />
      </View>
      <PropertyFilterChips
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />
      {hasDestination && (
        <Pressable
          style={styles.destBanner}
          onPress={() => setAnywhere(usingDestination)}
        >
          <Ionicons name={usingDestination ? 'flag' : 'globe-outline'} size={16} color="#163B73" />
          <Text style={styles.destText} numberOfLines={1}>
            {usingDestination ? `Showing homes near ${destinationLabel}` : 'Showing homes in all areas'}
          </Text>
          <Text style={styles.destAction}>{usingDestination ? 'Show all areas' : 'Near my destination'}</Text>
        </Pressable>
      )}
    </View>
  );

  if (loading) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View style={styles.topBar}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={18} color="#364153" />
            </Pressable>
            <Text style={styles.title}>Find Housing</Text>
            <View style={{ width: 36 }} />
          </View>
          <View style={styles.searchWrapper}>
            <PropertySearchBar value="" onChangeText={() => {}} />
          </View>
        </View>
        <View style={styles.listContent}>
          <PropertyCardSkeleton />
          <PropertyCardSkeleton />
          <PropertyCardSkeleton />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <FlatList
        data={properties}
        refreshControl={refreshControl}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 120 },
        ]}
        ListHeaderComponent={ListHeader}
        onEndReached={hasMore ? loadMore : undefined}
        onEndReachedThreshold={0.4}
        ListFooterComponent={
          loadingMore ? <ActivityIndicator style={{ paddingVertical: 16 }} color="#163B73" /> : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <EmptyState
              icon="home-outline"
              title="No properties found"
              subtitle={
                usingDestination
                  ? `No listings near ${destinationLabel} match yet. Try showing all areas.`
                  : 'Try adjusting your filters or search query'
              }
            />
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    shadowRadius: 4,

  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    color: '#1A2332',
    lineHeight: 26,
  },
  destBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(22, 59, 115, 0.07)',
  },
  destText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#163B73',
  },
  destAction: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#275DAD',
  },
  searchWrapper: {
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  emptyContainer: {
    flex: 1,
    paddingTop: 60,
    alignItems: 'center',
  },
});