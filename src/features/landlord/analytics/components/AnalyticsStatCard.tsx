import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { AnalyticsStat } from '../types/analytics.types';

interface Props { stat: AnalyticsStat; }

export default function AnalyticsStatCard({ stat }: Props) {
  const isPositive = stat.change >= 0;
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{stat.value}</Text>
      <View style={[styles.changePill, { backgroundColor: isPositive ? colors.successLight : colors.errorLight }]}>
        <Text style={{ color: isPositive ? colors.success : colors.error, fontSize: 11, fontWeight: '600' }}>{isPositive ? '↑' : '↓'} {Math.abs(stat.change)}%</Text>
      </View>
      <Text style={styles.label}>{stat.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 14, flex: 1 },
  value: { color: colors.primary, fontSize: 20, fontWeight: '700', marginBottom: 4 },
  changePill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginBottom: 4 },
  label: { color: colors.textSecondary, fontSize: 12, fontWeight: '500' },
});