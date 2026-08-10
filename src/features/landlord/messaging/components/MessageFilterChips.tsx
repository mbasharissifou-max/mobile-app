import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { MessageFilter } from '../types/messaging.types';
import { FILTER_TABS } from '../constants/messagingData';

interface Props {
  activeFilter: MessageFilter;
  onFilterChange: (filter: MessageFilter) => void;
}

export default function MessageFilterChips({ activeFilter, onFilterChange }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20, marginBottom: 12 }}>
      {FILTER_TABS.map((tab) => {
        const isActive = tab.id === activeFilter;
        return (
          <Pressable key={tab.id} onPress={() => onFilterChange(tab.id)} style={[styles.chip, { backgroundColor: isActive ? colors.primary : colors.surfaceAlt }]}>
            <Text style={{ color: isActive ? '#FFFFFF' : colors.textSecondary, fontWeight: '600', fontSize: 12 }}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
});