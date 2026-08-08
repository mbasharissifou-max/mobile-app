import React from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useProviders } from '../hooks/useProviders';
import { ProviderCard } from '../components/ProviderCard';
import { colors } from '@/shared/theme/colors';
import type { UtilityCategory } from '../types/utility.types';

const CATEGORY_NAMES: Record<string, string> = {
  electricity: 'Electricity Providers',
  water: 'Water Providers',
  gas: 'Gas Providers',
  internet: 'Internet Providers',
};

export default function ProvidersScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { providers, searchQuery, setSearchQuery, handleConnect } = useProviders(
    category as UtilityCategory
  );

  const title = CATEGORY_NAMES[category] || 'Providers';

  const renderItem = ({ item }: { item: any }) => (
    <ProviderCard
      provider={item}
      onConnect={() => handleConnect(item.id)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search providers..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Provider List */}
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
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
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
});