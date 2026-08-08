import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

interface WorkModeBadgeProps {
  mode: 'remote' | 'hybrid' | 'onsite';
}

const MODE_CONFIG = {
  remote: { label: 'Remote', color: '#22C55E' },
  hybrid: { label: 'Hybrid', color: '#F59E0B' },
  onsite: { label: 'On-Site', color: colors.primary },
};

export function WorkModeBadge({ mode }: WorkModeBadgeProps) {
  const config = MODE_CONFIG[mode];

  return (
    <View style={[styles.badge, { backgroundColor: config.color }]}>
      <Text style={styles.text}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
});