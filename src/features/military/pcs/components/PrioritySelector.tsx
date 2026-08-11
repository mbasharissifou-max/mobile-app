// src/features/military/pcs/components/PrioritySelector.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TaskPriority } from '../types/pcs.types';

interface Props {
  selected: TaskPriority | null;
  onSelect: (p: TaskPriority) => void;
}

const OPTIONS: { label: TaskPriority; bg: string; selectedBg: string; color: string; selectedBorder: string }[] = [
  { label: 'High',   bg: '#FEF2F2', selectedBg: '#FEF2F2', color: '#FB2C36', selectedBorder: '#FFC9C9' },
  { label: 'Medium', bg: '#FFFBEB', selectedBg: '#FFFBEB', color: '#E17100', selectedBorder: '#FDE68A' },
  { label: 'Low',    bg: '#F0FDF4', selectedBg: '#F0FDF4', color: '#00A63E', selectedBorder: '#A7F3D0' },
];

export default function PrioritySelector({ selected, onSelect }: Props) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((o) => {
        const isSelected = selected === o.label;
        return (
          <TouchableOpacity
            key={o.label}
            style={[
              styles.button,
              { backgroundColor: o.bg },
              isSelected && { borderWidth: 1.5, borderColor: o.selectedBorder },
            ]}
            onPress={() => onSelect(o.label)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, { color: o.color }, isSelected && styles.labelSelected]}>
              {o.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
  },
  labelSelected: {
    fontWeight: '800',
  },
});
