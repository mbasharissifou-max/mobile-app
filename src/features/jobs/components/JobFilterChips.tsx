import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import type { JobFilter } from '../types/job.types';
import { JOB_FILTERS } from '../constants/jobsData';
import { colors } from '@/shared/theme/colors';

interface JobFilterChipsProps {
  activeFilter: JobFilter;
  onFilterChange: (filter: JobFilter) => void;
}

export function JobFilterChips({
  activeFilter,
  onFilterChange,
}: JobFilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {JOB_FILTERS.map((chip) => {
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
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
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