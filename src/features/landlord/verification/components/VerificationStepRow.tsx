import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { VerificationStep } from '../types/verification.types';

const ICON_MAP = {
  completed: { icon: 'checkmark-circle', color: colors.success },
  in_progress: { icon: 'time', color: colors.warning },
  pending: { icon: 'ellipse-outline', color: colors.textMuted },
  locked: { icon: 'lock-closed', color: colors.textMuted },
};

interface Props { step: VerificationStep; }

export default function VerificationStepRow({ step }: Props) {
  const config = ICON_MAP[step.status];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 }}>
      <Ionicons name={config.icon as any} size={22} color={config.color} />
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{step.label}</Text>
        {step.date && <Text style={styles.date}>{step.date}</Text>}
      </View>
      <Text style={[styles.statusText, { color: config.color }]}>{step.status.replace('_', ' ')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { color: colors.textPrimary, fontSize: 14, fontWeight: '600' },
  date: { color: colors.textMuted, fontSize: 12 },
  statusText: { fontSize: 12, fontWeight: '500', textTransform: 'capitalize' as const },
});