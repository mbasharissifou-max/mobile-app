import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { UtilityCategory, UtilityHomeCategory } from '../types/utility.types';
import { CategoryCard } from './CategoryCard';

interface QuickCategoriesSectionProps {
  categories: UtilityHomeCategory[];
  onCategoryPress: (category: UtilityCategory) => void;
}

export function QuickCategoriesSection({
  categories,
  onCategoryPress,
}: QuickCategoriesSectionProps) {
  // Split into rows of 2
  const rows: UtilityHomeCategory[][] = [];
  for (let i = 0; i < categories.length; i += 2) {
    rows.push(categories.slice(i, i + 2));
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Quick Categories</Text>
      <View style={styles.grid}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((category) => (
              <View key={category.id} style={styles.cardWrapper}>
                <CategoryCard
                  category={category}
                  onPress={() => onCategoryPress(category.id)}
                />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 16,
    width: '100%',
  },

  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 21,
    color: '#163B73',
  },

  grid: {
    marginTop: 12,
    gap: 12, // Handles vertical spacing between rows cleanly
  },

  row: {
    flexDirection: 'row',
    gap: 12, // Handles horizontal spacing between cards cleanly
    // REMOVED fixed height: 146 that was squishing the cards
  },

  cardWrapper: {
    flex: 1,
  },
});