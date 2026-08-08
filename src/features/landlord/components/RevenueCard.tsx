import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

interface RevenueCardProps {
  revenue: number;
  change: number;
}

export function RevenueCard({ revenue, change }: RevenueCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Monthly Revenue</Text>
      <Text style={styles.amount}>${revenue.toLocaleString()}</Text>
      <View style={styles.changeBadge}>
        <Text style={styles.changeText}>+{change}% vs last month</Text>
      </View>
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
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  amount: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    color: colors.accent,
  },
  changeBadge: {
    backgroundColor: 'rgba(34,197,94,0.1)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  changeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#22C55E',
  },
});