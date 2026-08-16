import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import type { ResourceCategory } from '../types/resource.types';
import { CATEGORY_TABS } from '../constants/resourcesData';

interface CategoryTabsProps {
  activeCategory: ResourceCategory;
  onCategoryChange: (category: ResourceCategory) => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  // Split into 2 rows of 3
  const row1 = CATEGORY_TABS.slice(0, 3);
  const row2 = CATEGORY_TABS.slice(3, 6);

  const renderButton = (tab: typeof CATEGORY_TABS[0]) => {
    const isActive = activeCategory === tab.id;
    return (
      <Pressable
        key={tab.id}
        style={[styles.btn, isActive && { borderColor: tab.color,
        }]}
        onPress={() => onCategoryChange(tab.id)}
      >
        <Text style={styles.emoji}>{tab.emoji}</Text>
        <Text style={[styles.label, isActive && { color: tab.color, fontFamily: 'Inter_600SemiBold' }]}>
          {tab.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>{row1.map(renderButton)}</View>
      <View style={styles.row}>{row2.map(renderButton)}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  emoji: {
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
  },
  label: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    textAlign: 'center',
  },
});