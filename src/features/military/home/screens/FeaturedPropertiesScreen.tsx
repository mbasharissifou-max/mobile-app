import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { EmptyState } from '../../../../shared/components/ui/EmptyState';
import { PropertyCard } from '../../properties/components/PropertyCard';
import { PropertyCardSkeleton } from '../../properties/components/PropertyCard.skeleton';
import { PropertySearchBar } from '../../properties/components/PropertySearchBar';
import { PropertyFilterChips } from '../../properties/components/PropertyFilterChips';
import { usePropertyList } from '../../properties/hooks/usePropertyList';
import type { Property } from '../../properties/types/property.types';

export default function FeaturedPropertiesScreen() {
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
        <Text style={styles.title}>Featured Houses</Text>
        <View style={{ width: 36 }} />
      </View>
      <View style={styles.searchWrapper}>
        <PropertySearchBar value={searchQuery} onChangeText={handleSearch} />
      </View>
      <PropertyFilterChips
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />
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
            <Text style={styles.title}>Featured Houses</Text>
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
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <EmptyState
              icon="home-outline"
              title="No featured properties"
              subtitle="Check back later for new listings"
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