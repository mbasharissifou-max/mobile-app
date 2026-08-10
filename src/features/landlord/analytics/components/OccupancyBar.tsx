import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';

interface Props { occupied: number; total: number; }

export default function OccupancyBar({ occupied, total }: Props) {
  const percent = Math.round((occupied / total) * 100);
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 4 }}>
        <Text style={styles.percentText}>{percent}% Occupied</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.filled, { width: `${percent}%` as any, backgroundColor: colors.primary }]} />
        <View style={[styles.vacant, { width: `${100 - percent}%` as any }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  percentText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  track: { height: 16, borderRadius: 8, flexDirection: 'row', overflow: 'hidden' },
  filled: { height: 16 },
  vacant: { height: 16, backgroundColor: colors.mutedBg },
});