import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import type { ResourceCategory } from '../types/resource.types';
import { CATEGORY_TABS } from '../constants/resourcesData';

interface CategoryTabsProps {
  activeCategory: ResourceCategory;
  onCategoryChange: (category: ResourceCategory) => void;
}

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORY_TABS.map((tab) => {
        const isActive = activeCategory === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={[styles.tab, isActive && { borderColor: tab.color }]}
            onPress={() => onCategoryChange(tab.id)}
          >
            <Text style={styles.emoji}>{tab.emoji}</Text>
            <Text
              style={[
                styles.label,
                isActive && { color: tab.color, fontFamily: 'Inter_600SemiBold' },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 12,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.1)',
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
});