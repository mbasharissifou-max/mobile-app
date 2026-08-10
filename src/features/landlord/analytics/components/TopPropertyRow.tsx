import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { PropertyPerformance } from '../types/analytics.types';

interface Props { property: PropertyPerformance; }

export default function TopPropertyRow({ property }: Props) {
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 }}>
        <Text style={styles.rank}>{property.rank}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{property.name}</Text>
          <Text style={styles.stats}>{property.views} views · {property.inquiries} inquiries</Text>
        </View>
        <Text style={styles.price}>${property.revenue.toLocaleString()}</Text>
      </View>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  rank: { color: colors.primary, fontSize: 18, fontWeight: '700', width: 24 },
  name: { color: colors.textPrimary, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  stats: { color: colors.textSecondary, fontSize: 12 },
  price: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.mutedBg },
});