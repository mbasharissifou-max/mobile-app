import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';

export default function LandlordStatsRow() {
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { stats } = useLandlordDashboard();

  const cardWidth = (width - 40 - 16) / 3; // 20 padding each side, 16 gap total

  const items = [
    { label: 'Listings', value: stats.totalListings },
    { label: 'Occupied', value: stats.occupiedCount },
    { label: 'Vacant', value: stats.vacantCount },
  ];

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {items.map((item) => (
          <View
            key={item.label}
            style={[
              styles.card,
              {
                width: cardWidth,
                paddingVertical: 16 * scale,
                paddingHorizontal: 12 * scale,
              },
            ]}
          >
            <Text style={[styles.value, { fontSize: 22 * scale }]}>{item.value}</Text>
            <Text style={[styles.label, { fontSize: 12 * scale }]}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
  },
  value: {
    color: colors.primary,
    fontWeight: '700',
    marginBottom: 2,
  },
  label: {
    color: colors.textSecondary,
    fontWeight: '500',
  },
});