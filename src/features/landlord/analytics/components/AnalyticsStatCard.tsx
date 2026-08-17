// src/features/landlord/analytics/components/AnalyticsStatCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AnalyticsStat } from '../types/analytics.types';

interface Props { stat: AnalyticsStat; }

export default function AnalyticsStatCard({ stat }: Props) {
  const pillBg    = stat.changePositive ? 'rgba(34, 197, 94, 0.12)' : 'rgba(239, 68, 68, 0.12)';
  const pillColor = stat.changePositive ? '#16A34A' : '#EF4444';

  return (
    <View style={styles.card}>
      {/* Row 1: icon circle ← → change pill */}
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, { backgroundColor: stat.iconBg }]}>
          <Ionicons name={stat.iconName as any} size={17} color={stat.iconColor} />
        </View>
        <View style={[styles.pill, { backgroundColor: pillBg }]}>
          <Text style={[styles.pillText, { color: pillColor }]}>{stat.changeLabel}</Text>
        </View>
      </View>

      {/* Row 2: big value */}
      <Text style={styles.value}>{stat.value}</Text>

      {/* Row 3: label */}
      <Text style={styles.label}>{stat.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  value: {
    color: '#1A2A3A',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    marginTop: 8,
  },
  label: {
    color: '#6B7FA3',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
});