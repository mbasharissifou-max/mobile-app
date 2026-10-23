import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { PartnerProfileStats } from '../types/profile.types';
interface Props { stats: PartnerProfileStats; }
export default function PartnerProfileStatsRow({ stats }: Props) {
  const items = [{ label: 'Families', value: stats.familiesServed }, { label: 'Resources', value: stats.activeResources }, { label: 'Events', value: stats.eventsHosted }, { label: 'Rating', value: stats.rating }];
  return (
    <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20, marginBottom: 20 }}>
      {items.map((item) => (<View key={item.label} style={styles.card}><Text style={styles.value}>{item.value}</Text><Text style={styles.label}>{item.label}</Text></View>))}
    </View>
  );
}
const styles = StyleSheet.create({ card: { flex: 1, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 16, paddingVertical: 12, alignItems: 'center' }, value: { color: colors.primary, fontSize: 18, fontWeight: '700', marginBottom: 2 }, label: { color: colors.textSecondary, fontSize: 11, fontWeight: '500' } });
