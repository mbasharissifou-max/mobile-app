// src/features/military/properties/screens/SavedPropertiesScreen.tsx
import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { MOCK_PROPERTIES } from '../constants/propertyData';
import { PropertyCard } from '../components/PropertyCard';
import { usePropertyList } from '../hooks/usePropertyList'; // FIX: Imported hook
import { colors } from '@/shared/theme/colors';
import type { Property } from '../types/property.types';

export default function SavedPropertiesScreen() {
  const router = useRouter();
  const { handleToggleSave } = usePropertyList(); // FIX: Extracted toggle save function
  
  // Note: In a full implementation, this would come from a global state/store
  const savedProperties = MOCK_PROPERTIES.filter((p) => p.isSaved);

  const handlePropertyPress = (property: Property) => {
    router.push(`/(military)/properties/${property.id}` as any);
  };

  const renderItem = ({ item }: { item: Property }) => (
    <PropertyCard
      property={item}
      // FIX: Replaced empty callback with actual hook function
      onSave={() => handleToggleSave(item.id)}
      onPress={() => handlePropertyPress(item)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.title}>Saved Properties</Text>
        <View style={{ width: 24 }} />
      </View>

      {savedProperties.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="heart-outline"
            title="No saved properties yet"
            subtitle="Browse properties and tap the heart icon to save"
          />
          <Pressable
            style={styles.browseButton}
            onPress={() => router.push('/(military)/properties' as any)}
          >
            <Text style={styles.browseButtonText}>Browse Properties</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={savedProperties}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  browseButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 16,
  },
  browseButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
});