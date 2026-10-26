// src/features/military/properties/components/detail/ReportingTimePicker.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export const REPORTING_TIMES = ['06:00', '06:30', '06:45', '07:00', '07:30', '08:00', '08:30'];

export const formatTime12 = (hhmm: string): string => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
};

export function ReportingTimePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View>
      <Text style={styles.label}>Report time at the gate</Text>
      <View style={styles.wrap}>
        {REPORTING_TIMES.map((t) => {
          const active = t === value;
          return (
            <Pressable
              key={t}
              onPress={() => onChange(t)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{formatTime12(t)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: 'Inter_700Bold', fontSize: 12, lineHeight: 16, color: '#364153', marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  chipActive: { backgroundColor: '#163B73', borderColor: '#163B73' },
  chipText: { fontFamily: 'Inter_700Bold', fontSize: 12, lineHeight: 16, color: '#364153' },
  chipTextActive: { color: '#FFFFFF' },
});
