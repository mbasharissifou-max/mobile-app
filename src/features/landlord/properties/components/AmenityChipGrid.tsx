import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';

interface Props {
  options: string[];
  selected: string[];
  onToggle: (name: string) => void;
}

export default function AmenityChipGrid({ options, selected, onToggle }: Props) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((opt) => {
        const isSelected = selected.includes(opt);
        return (
          <Pressable
            key={opt}
            onPress={() => onToggle(opt)}
            style={[styles.chip, { backgroundColor: isSelected ? colors.primary : colors.surfaceAlt }]}
          >
            <Text style={[styles.chipText, { color: isSelected ? '#FFFFFF' : colors.textSecondary }]}>{opt}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
});