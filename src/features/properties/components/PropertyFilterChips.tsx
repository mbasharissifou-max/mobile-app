import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import type { PropertyFilter } from '../types/property.types';
import { FILTER_CHIPS } from '../constants/propertyData';
import { colors } from '@/shared/theme/colors';

interface PropertyFilterChipsProps {
  activeFilter: PropertyFilter;
  onFilterChange: (filter: PropertyFilter) => void;
}

export function PropertyFilterChips({
  activeFilter,
  onFilterChange,
}: PropertyFilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTER_CHIPS.map((chip) => {
        const isActive = activeFilter === chip.id;
        return (
          <Pressable
            key={chip.id}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onFilterChange(chip.id)}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {chip.label}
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
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border || 'rgba(255,255,255,0.6)',
    backgroundColor: 'transparent',
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});