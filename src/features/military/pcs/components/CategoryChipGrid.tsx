// src/features/military/pcs/components/CategoryChipGrid.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import { TASK_CATEGORIES } from '../constants/pcsData';
import { TaskCategory } from '../types/pcs.types';

interface Props {
  selected: TaskCategory | null;
  onToggle: (cat: TaskCategory) => void;
}

export default function CategoryChipGrid({ selected, onToggle }: Props) {
  return (
    <View style={styles.grid}>
      {TASK_CATEGORIES.map((cat) => {
        const isSelected = selected === cat;
        return (
          <TouchableOpacity
            key={cat}
            onPress={() => onToggle(cat)}
            activeOpacity={0.7}
            style={[
              styles.chip,
              isSelected && styles.chipSelected,
            ]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(22,59,115,0.08)',
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  labelSelected: {
    color: '#FFFFFF',
  },
});
