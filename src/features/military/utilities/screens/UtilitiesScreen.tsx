import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { BackButton } from '@/shared/components/ui/BackButton';
import { useUtilities } from '../hooks/useUtilities';
import { SetupProgressCard } from '../components/SetupProgressCard';
import { CategoryCard } from '../components/CategoryCard';
import { colors } from '@/shared/theme/colors';

export default function UtilitiesScreen() {
  const {
    categories,
    connectedCount,
    totalCount,
    connectedProviders,
    handleCategoryPress,
  } = useUtilities();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Utilities</Text>
          <Text style={styles.subtitle}>
            Set up your essential services
          </Text>
        </View>

        {/* Progress Card */}
        <View style={styles.progressContainer}>
          <SetupProgressCard
            connectedCount={connectedCount}
            totalCount={totalCount}
          />
        </View>

        {/* Category Cards */}
        <View style={styles.categoriesContainer}>
          <Text style={styles.sectionTitle}>Service Categories</Text>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() => handleCategoryPress(category.id)}
            />
          ))}
        </View>

        {/* Recently Connected */}
        {connectedProviders.length > 0 && (
          <View style={styles.connectedContainer}>
            <Text style={styles.sectionTitle}>Recently Connected</Text>
            {connectedProviders.map((provider) => (
              <View key={provider.id} style={styles.connectedRow}>
                <View style={styles.connectedDot} />
                <Text style={styles.connectedName}>{provider.name}</Text>
                <Text style={styles.connectedBadge}>Connected</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 120,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 16,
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
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  connectedContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 8,
  },
  connectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  connectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  connectedName: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  connectedBadge: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#22C55E',
  },
});