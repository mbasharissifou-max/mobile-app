// src/features/landlord/analytics/components/TopPropertyRow.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PropertyPerformance } from '../types/analytics.types';

interface Props { property: PropertyPerformance; isLast?: boolean; }

export default function TopPropertyRow({ property, isLast = false }: Props) {
  return (
    <View style={[styles.row, isLast ? null : styles.rowGap]}>
      {/* Gradient rank badge */}
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.rankBadge}
      >
        <Text style={styles.rankText}>{property.rank}</Text>
      </LinearGradient>

      {/* Name + meta */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{property.name}</Text>
        <Text style={styles.meta}>
          {property.views} views • {property.inquiries} inquiries
        </Text>
      </View>

      {/* Revenue */}
      <Text style={styles.price}>${property.revenue.toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
  },
  rowGap: {
    marginBottom: 12,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  rankText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#1A2A3A',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
    marginBottom: 2,
  },
  meta: {
    color: '#6B7FA3',
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 15,
  },
  price: {
    color: '#163B73',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
    flexShrink: 0,
  },
});