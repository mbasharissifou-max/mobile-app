import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { PropertyStatus } from '../types/property.types';

const STATUS_CONFIG: Record<PropertyStatus, { bg: string; text: string; label: string }> = {
  active: { bg: colors.successLight, text: colors.success, label: 'Active' },
  draft: { bg: colors.warningLight, text: colors.warning, label: 'Draft' },
  rejected: { bg: colors.errorLight, text: colors.error, label: 'Rejected' },
};

interface Props {
  status: PropertyStatus;
}

export default function PropertyStatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
  },
});