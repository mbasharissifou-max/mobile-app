import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { ActivityFeedItem } from '../types/partner.types';

interface Props { items: ActivityFeedItem[]; }

export default function PartnerActivityFeed({ items }: Props) {
  const { width } = useWindowDimensions();
  const scale = width / 393;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <Text style={[styles.sectionTitle, { fontSize: 16 * scale }]}>Recent Activities</Text>
      <View style={styles.card}>
        {items.slice(0, 5).map((item, i) => (
          <View key={item.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 * scale, gap: 10 }}>
            <View style={[styles.dot, { backgroundColor: item.dotColor }]} />
            <Text style={[styles.desc, { fontSize: 13 * scale, flex: 1 }]}>{item.description}</Text>
            <Text style={[styles.time, { fontSize: 11 * scale }]}>{item.timestamp}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: colors.textPrimary, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  desc: { color: colors.textPrimary, fontWeight: '500' },
  time: { color: colors.textMuted },
});