import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { PropertyStatus } from '../types/property.types';

interface TabItem {
  id: PropertyStatus;
  label: string;
}

interface Props {
  activeTab: PropertyStatus;
  onTabChange: (tab: PropertyStatus) => void;
  tabs: TabItem[];
}

export default function StatusTabRow({ activeTab, onTabChange, tabs }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            style={[styles.tab, { backgroundColor: isActive ? colors.primary : colors.surfaceAlt }]}
          >
            <Text style={[styles.tabText, { color: isActive ? '#FFFFFF' : colors.textSecondary }]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
  },
});