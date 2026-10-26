import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../../shared/theme';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';

export default function LandlordRevenueCard() {
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { stats } = useLandlordDashboard();

  const isPositive = stats.revenueChange >= 0;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <LinearGradient
        colors={[colors.primary, colors.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { padding: 20 * scale }]}
      >
        <Text style={[styles.revenueLabel, { fontSize: 13 * scale }]}>Monthly Rent Roll</Text>
        <Text style={[styles.revenueValue, { fontSize: 32 * scale }]}>
          ${stats.monthlyRevenue.toLocaleString()}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <View
            style={[
              styles.changeBadge,
              { backgroundColor: isPositive ? colors.successLight : colors.errorLight },
            ]}
          >
            <Text style={[styles.changeText, { fontSize: 12 * scale, color: isPositive ? colors.success : colors.error }]}>
              {isPositive ? '↑' : '↓'} {Math.abs(stats.revenueChange)}%
            </Text>
          </View>
          <Text style={[styles.changeSubtext, { fontSize: 12 * scale }]}> vs last month</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
  },
  revenueLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
    marginBottom: 4,
  },
  revenueValue: {
    color: colors.accent,
    fontWeight: '700',
  },
  changeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  changeText: {
    fontWeight: '600',
  },
  changeSubtext: {
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '400',
  },
});