// src/features/landlord/profile/components/business-profile/BusinessProfileStats.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import type { BusinessProfileStats as Stats } from '../../types/business-profile.types';

interface Props {
  stats: Stats;
}

const ITEMS = [
  {
    key: 'properties',
    icon: 'business-outline',
    value: (s: Stats) => s.properties.toString(),
    label: 'Properties',
    iconBg: 'rgba(22,59,115,0.082)',
    iconColor: '#163B73',
  },
  {
    key: 'rentals',
    icon: 'checkmark-circle-outline',
    value: (s: Stats) => s.completedRentals.toString(),
    label: 'Completed Rentals',
    iconBg: 'rgba(34,197,94,0.082)',
    iconColor: '#22C55E',
  },
  {
    key: 'reviews',
    icon: 'star-outline',
    value: (s: Stats) => s.reviews.toString(),
    label: 'Reviews',
    iconBg: 'rgba(244,197,66,0.082)',
    iconColor: '#F4C542',
  },
  {
    key: 'rating',
    icon: 'trending-up-outline',
    value: (s: Stats) => s.rating.toFixed(1),
    label: 'Rating',
    iconBg: 'rgba(245,158,11,0.082)',
    iconColor: '#F59E0B',
  },
] as const;

export function BusinessProfileStats({ stats }: Props) {
  return (
    <View style={styles.grid}>
      {ITEMS.map((item) => (
        <View key={item.key} style={styles.card}>
          <View
            style={[styles.iconCircle, { backgroundColor: item.iconBg }]}
          >
            <Ionicons
              name={item.icon as any}
              size={18}
              color={item.iconColor}
            />
          </View>
          <View style={styles.textBlock}>
            <Text style={styles.value}>{item.value(stats)}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: "center",
    paddingHorizontal: 0,
    paddingVertical: 10,
    gap: 12,
  },
  card: {

    width: '45%',
    height: 80,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBlock: {
    flex: 1,
  },
  value: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
    color: '#1A2A3A',
  },
  label: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    color: '#6B7FA3',
  },
});