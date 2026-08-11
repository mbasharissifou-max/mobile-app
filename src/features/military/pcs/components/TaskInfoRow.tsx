// src/features/military/pcs/components/TaskInfoRow.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

interface Props {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
  showDivider?: boolean;
}

export default function TaskInfoRow({ icon, label, value, showDivider = true }: Props) {
  return (
    <View style={[styles.row, showDivider && styles.divider]}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={16} color={colors.primary} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(30,58,95,0.07)',
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 14,
    backgroundColor: '#EEF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  label: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7A99',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
    textAlign: 'right',
  },
});
