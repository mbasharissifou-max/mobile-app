// src/features/military/properties/screens/SavedPropertiesScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState, useMemo, useCallback } from 'react';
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
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyCardSkeleton } from '../components/PropertyCard.skeleton';
import { PropertySearchBar } from '../components/PropertySearchBar';
import { useSavedIds } from '../hooks/useSaveIds';
import { useBrowsePropertiesQuery } from '../services/propertiesApi';
import { mapProperty } from '../utils/propertyMappers';
import type { Property } from '../types/property.types';

export default function SavedPropertiesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedIds, toggleSave, refetch: refetchSaved } = useSavedIds();
  const { data: browseData, refetch: refetchBrowse } = useBrowsePropertiesQuery();
  const { refreshControl } = usePullToRefresh([refetchSaved, refetchBrowse]);
  const [searchQuery, setSearchQuery] = useState('');

  // Derive saved properties from the shared store — live, no stale data
  const savedProperties = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return (browseData?.items ?? [])
      .filter((p) => savedIds.has(p.id))
      .map((p) => mapProperty(p, true))
      .filter((p) =>
        query
          ? p.name.toLowerCase().includes(query) ||
            p.location.toLowerCase().includes(query)
          : true
      );
  }, [browseData, savedIds, searchQuery]);

  const handleSearch = useCallback((text: string) => setSearchQuery(text), []);

  const handlePropertyPress = useCallback(
    (property: Property) => {
      router.push(`/(military)/properties/property-detail/${property.id}` as any);
    },
    [router]
  );

  const renderItem = ({ item }: { item: Property }) => (
    <PropertyCard
      property={item}
      onSave={() => toggleSave(item.id)}
      onPress={() => handlePropertyPress(item)}
    />
  );

  // ── header (identical pattern to FeaturedPropertiesScreen / PropertyListScreen) ──
  const ListHeader = (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <View style={styles.topBar}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#364153" />
        </Pressable>
        <Text style={styles.title}>Saved Properties</Text>
        {/* Invisible spacer keeps title centred */}
        <View style={{ width: 36 }} />
      </View>

      {/* Only show search bar when there are saved items */}
      {savedIds.size > 0 && (
        <View style={styles.searchWrapper}>
          <PropertySearchBar value={searchQuery} onChangeText={handleSearch} />
        </View>
      )}

      {/* Live count pill */}
      {savedIds.size > 0 && (
        <View style={styles.countPill}>
          <Ionicons name="heart" size={12} color="#163B73" />
          <Text style={styles.countText}>
            {savedProperties.length}{' '}
            {savedProperties.length === 1 ? 'property' : 'properties'} saved
          </Text>
        </View>
      )}
    </View>
  );

  // ── empty state when nothing has been saved yet ──────────────────────────
  if (savedIds.size === 0) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View style={styles.topBar}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={18} color="#364153" />
            </Pressable>
            <Text style={styles.title}>Saved Properties</Text>
            <View style={{ width: 36 }} />
          </View>
        </View>

        <View style={styles.emptyContainer}>
          <EmptyState
            icon="heart-outline"
            title="Nothing saved yet"
            subtitle="Tap the heart on any property to save it here for later"
          />
          <Pressable
            style={styles.browseButton}
            onPress={() => router.push('/(military)/properties' as any)}
          >
            <Ionicons name="search-outline" size={16} color="#FFFFFF" />
            <Text style={styles.browseButtonText}>Browse Properties</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  // ── search returned no results ────────────────────────────────────────────
  const SearchEmpty = (
    <View style={styles.emptyContainer}>
      <EmptyState
        icon="search-outline"
        title="No matches"
        subtitle={`Nothing saved matches "${searchQuery}"`}
      />
    </View>
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <FlatList
        data={savedProperties}
        refreshControl={refreshControl}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 120 },
        ]}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={SearchEmpty}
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
    paddingHorizontal: 20,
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
    fontFamily: 'Inter_700Bold',
    color: '#1A2332',
    lineHeight: 26,
  },
  searchWrapper: {
    // PropertySearchBar already adds paddingHorizontal: 20 internally
    marginBottom: 4,
  },
  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#163B73',
  },

  /* List */
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },

  /* Empty / browse CTA */
  emptyContainer: {
    flex: 1,
    paddingTop: 60,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
    backgroundColor: '#163B73',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 13,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  browseButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});