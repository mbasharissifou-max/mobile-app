import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  UtilityCategory,
  UtilityHomeCategory,
} from '../types/utility.types';

import { CategoryCard } from './CategoryCard';

interface QuickCategoriesSectionProps {
  categories: UtilityHomeCategory[];

  onCategoryPress: (
    category: UtilityCategory
  ) => void;
}

export function QuickCategoriesSection({
  categories,
  onCategoryPress,
}: QuickCategoriesSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>
        Quick Categories
      </Text>

      <View style={styles.grid}>
        {categories.map(
          (category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() =>
                onCategoryPress(
                  category.id
                )
              }
            />
          )
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 16,
    width: 353, // Match Figma container width
  },

  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 21,
    color: '#163B73',
  },

  grid: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    // 353px total width minus 12px gap = 341px / 2 = ~170.5px per card
    columnGap: 12, 
    rowGap: 12,
  },
});