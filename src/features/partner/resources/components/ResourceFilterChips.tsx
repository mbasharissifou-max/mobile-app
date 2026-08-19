// src/features/partner/resources/components/ResourceFilterChips.tsx
import React from 'react';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { RESOURCE_CATEGORIES } from '../constants/resourcesData';

interface ResourceFilterChipsProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function ResourceFilterChips({
  activeCategory,
  onCategoryChange,
}: ResourceFilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}
    >
      {RESOURCE_CATEGORIES.map((cat) => {
        const isActive = cat === activeCategory;
        if (isActive) {
          return (
            <LinearGradient
              key={cat}
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.chipActive}
            >
              <Pressable onPress={() => onCategoryChange(cat)} style={styles.chipPressable}>
                <Text style={styles.chipTextActive}>{cat}</Text>
              </Pressable>
            </LinearGradient>
          );
        }
        return (
          <Pressable
            key={cat}
            onPress={() => onCategoryChange(cat)}
            style={styles.chipInactive}
          >
            <Text style={styles.chipTextInactive}>{cat}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 2, // prevent shadow clipping
  },
  // Active chip — LinearGradient wraps the pressable
  chipActive: {
    borderRadius: 9999,
    overflow: 'hidden',
  },
  chipPressable: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipTextActive: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  // Inactive chip
  chipInactive: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    borderRadius: 9999,
  },
  chipTextInactive: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#62748E',
    textAlign: 'center',
  },
});