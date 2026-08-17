// src/features/landlord/properties/components/StatusTabRow.tsx

import React from 'react';
import {
  ScrollView,
  Pressable,
  Text,
  StyleSheet,
  View,
} from 'react-native';

import type { PropertyStatus } from '../types/property.types';

interface TabItem {
  id: PropertyStatus;
  label: string;
}

interface Props {
  activeTab: PropertyStatus;
  onTabChange: (tab: PropertyStatus) => void;
  tabs: TabItem[];
}

// ---------------------------------------------------------------------------
// Figma values
// Active pill  → linear-gradient(135deg, #163B73 0%, #275DAD 100%)
// Inactive     → rgba(255,255,255,0.85) with border rgba(22,59,115,0.1)
// Text active  → #FFFFFF  weight 600
// Text inactive→ #6B7FA3  weight 600
// Pill height  → 30px, border-radius 9999px
// ---------------------------------------------------------------------------

export default function StatusTabRow({
  activeTab,
  onTabChange,
  tabs,
}: Props) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              style={[
                styles.pill,
                isActive ? styles.pillActive : styles.pillInactive,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  isActive ? styles.textActive : styles.textInactive,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    // bleeds to screen edge so first pill is flush with content padding
    marginBottom: 0,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,          // tiny shadow room
  },
  pill: {
    height: 30,
    paddingHorizontal: 14,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillActive: {
    // Figma: linear-gradient(135°, #163B73 → #275DAD)
    // React Native StyleSheet can't do gradient on View;
    // we use the solid midpoint and let LinearGradient wrap when available.
    // The screen imports LinearGradient wrapper from expo-linear-gradient.
    backgroundColor: '#163B73',
  },
  pillInactive: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(22,59,115,0.1)',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
  textActive: {
    color: '#FFFFFF',
  },
  textInactive: {
    color: '#6B7FA3',
  },
});
