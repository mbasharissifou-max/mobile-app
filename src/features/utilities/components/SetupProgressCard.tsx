import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

interface SetupProgressCardProps {
  connectedCount: number;
  totalCount: number;
}

export function SetupProgressCard({
  connectedCount,
  totalCount,
}: SetupProgressCardProps) {
  const progress = totalCount > 0 ? connectedCount / totalCount : 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Setup Progress</Text>

      {/* Progress Bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${Math.max(progress * 100, 4)}%` },
          ]}
        />
      </View>

      <Text style={styles.subtitle}>
        {connectedCount} of {totalCount} services connected
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
});