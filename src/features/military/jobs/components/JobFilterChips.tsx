import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet, View } from 'react-native';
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
    <View style={styles.wrapper}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    paddingHorizontal: 20,
    gap: 8,
    alignItems: 'center',  // vertically centers chips so they don't get clipped
    paddingVertical: 2,    // tiny vertical buffer so shadows/borders aren't cut off
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#6A7282',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});