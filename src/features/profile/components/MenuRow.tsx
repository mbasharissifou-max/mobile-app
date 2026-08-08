import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { MenuItem } from '../types/profile.types';

interface MenuRowProps {
  item: MenuItem;
  onPress: () => void;
}

export function MenuRow({ item, onPress }: MenuRowProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      {/* Icon */}
      <View style={[styles.iconBg, { backgroundColor: item.iconBg }]}>
        <Ionicons name={item.icon as any} size={18} color="#FFFFFF" />
      </View>

      {/* Label */}
      <Text style={styles.label}>{item.label}</Text>

      {/* Chevron */}
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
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
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
});