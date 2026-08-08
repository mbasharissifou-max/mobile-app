import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import type { MessageFilter } from '../types/messaging.types';
import { MESSAGE_FILTER_TABS } from '../constants/messagingData';
import { colors } from '@/shared/theme/colors';

interface MessageFilterChipsProps {
  activeFilter: MessageFilter;
  onFilterChange: (filter: MessageFilter) => void;
}

export function MessageFilterChips({
  activeFilter,
  onFilterChange,
}: MessageFilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {MESSAGE_FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onFilterChange(tab.id)}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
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
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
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