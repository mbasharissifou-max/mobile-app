import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

const FEATURE_ICONS: Record<string, string> = {
  'Parking': '🅿️',
  'A/C': '❄️',
  'Washer/Dryer': '🧺',
  'Pet Friendly': '🐾',
  'Pool': '🏊',
  'Military Discount': '🎖️',
  'Gym': '💪',
  'Storage': '📦',
  'Balcony': '🏢',
  'Dishwasher': '🍽️',
  'Furnished': '🛋️',
  'Garage': '🚗',
};

interface PropertyFeatureGridProps {
  features: string[];
}

export function PropertyFeatureGrid({ features }: PropertyFeatureGridProps) {
  return (
    <View style={styles.grid}>
      {features.map((feature, index) => (
        <View key={index} style={styles.chip}>
          <Text style={styles.chipIcon}>
            {FEATURE_ICONS[feature] || '✓'}
          </Text>
          <Text style={styles.chipText}>{feature}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.08)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 6,
  },
  chipIcon: {
    fontSize: 14,
  },
  chipText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
});