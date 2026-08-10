import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { ScheduleItem } from '../types/partner.types';

interface Props { schedule: ScheduleItem[]; }

export default function TodayScheduleCard({ schedule }: Props) {
  const { width } = useWindowDimensions();
  const scale = width / 393;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <Text style={[styles.sectionTitle, { fontSize: 16 * scale }]}>Today's Schedule</Text>
      <View style={styles.card}>
        {schedule.length === 0 ? (
          <Text style={{ color: colors.textSecondary, textAlign: 'center', paddingVertical: 16 }}>No scheduled items today</Text>
        ) : (
          schedule.map((item, i) => (
            <View key={item.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 * scale }}>
              {i > 0 && <View style={[styles.connector, { left: 27 }]} />}
              <Text style={[styles.time, { fontSize: 13 * scale }]}>{item.time}</Text>
              <View style={styles.vDivider} />
              <Text style={[styles.title, { fontSize: 13 * scale, flex: 1 }]}>{item.title}</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: colors.textPrimary, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16 },
  time: { color: colors.primary, fontWeight: '700', width: 80 },
  vDivider: { width: 1, height: 24, backgroundColor: colors.mutedBg, marginHorizontal: 10 },
  title: { color: colors.textPrimary, fontWeight: '500' },
  connector: { position: 'absolute' as const, top: -10, width: 2, height: 10, backgroundColor: colors.mutedBg },
});