import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import type { LandlordStats } from '../types/landlord.types';

interface StatsRowProps {
  stats: LandlordStats;
}

export function StatsRow({ stats }: StatsRowProps) {
  const items = [
    { value: stats.totalListings, label: 'Total' },
    { value: stats.occupiedCount, label: 'Occupied' },
    { value: stats.vacantCount, label: 'Vacant' },
  ];

  return (
    <View style={styles.row}>
      {items.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 4,
  },
  value: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: colors.primary,
  },
  label: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
});