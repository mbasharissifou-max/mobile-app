import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { usePropertyList } from '../hooks/usePropertyList';
import { PropertySearchBar } from '../components/PropertySearchBar';
import { PropertyFilterChips } from '../components/PropertyFilterChips';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyCardSkeleton } from '../components/PropertyCard.skeleton';
import { colors } from '@/shared/theme/colors';
import type { Property } from '../types/property.types';

export default function PropertyListScreen() {
  const router = useRouter();
  const {
    properties,
    activeFilter,
    searchQuery,
    loading,
    handleToggleSave,
    handleFilterChange,
    handleSearch,
  } = usePropertyList();

  const handlePropertyPress = (property: Property) => {
    router.push(`/(military)/properties/${property.id}` as any);
  };

  const renderItem = ({ item }: { item: Property }) => (
    <PropertyCard
      property={item}
      onSave={() => handleToggleSave(item.id)}
      onPress={() => handlePropertyPress(item)}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Find Housing</Text>
      <Text style={styles.subtitle}>
        {properties.length} {properties.length === 1 ? 'property' : 'properties'} available
      </Text>
    </View>
  );

  if (loading) {
    return (
      <ScreenWrapper paddingHorizontal={20} safeTop>
        {renderHeader()}
        <PropertySearchBar value="" onChangeText={() => {}} />
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Sticky Header */}
      <View style={styles.stickyHeader}>
        {renderHeader()}
        <PropertySearchBar value={searchQuery} onChangeText={handleSearch} />
        <PropertyFilterChips
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />
      </View>

      {/* Property List */}
      {properties.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="home-outline"
            title="No properties found"
            subtitle="Try adjusting your filters or search query"
          />
        </View>
      ) : (
        <FlatList
          data={properties}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  stickyHeader: {
    paddingTop: 60,
    backgroundColor: colors.background || '#F5F5F0',
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 120,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});