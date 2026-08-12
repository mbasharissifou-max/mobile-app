// src/features/military/messaging/components/MessageFilterChips.tsx
import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { MessageFilter } from '../types/messaging.types';
import { MESSAGE_FILTER_TABS } from '../constants/messagingData';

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
            {isActive ? (
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
              >
                <Text style={[styles.chipText, styles.chipTextActive]}>
                  {tab.label}
                </Text>
              </LinearGradient>
            ) : (
              <Text style={styles.chipText}>{tab.label}</Text>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    // Removed vertical padding, handled by the parent wrapper
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    height: 32,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  chipActive: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  gradient: {
    paddingHorizontal: 14,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 999,
  },
  chipText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#6B7A99',
    paddingHorizontal: 14,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});