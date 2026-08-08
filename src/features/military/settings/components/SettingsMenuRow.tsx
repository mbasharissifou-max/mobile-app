import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

interface SettingsMenuRowProps {
  icon: string;
  label: string;
  onPress: () => void;
  rightElement?: React.ReactNode;
}

export function SettingsMenuRow({
  icon,
  label,
  onPress,
  rightElement,
}: SettingsMenuRowProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Ionicons name={icon as any} size={20} color={colors.textPrimary} />
      <Text style={styles.label}>{label}</Text>
      {rightElement || (
        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
});