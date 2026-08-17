// src/features/landlord/profile/components/SettingsSection.tsx
//
// Renders:
//   SECTION LABEL (uppercase)
//   Each item → its own GlassCard (blue border variant)
//   8px gap between cards (Figma: gap:8 in the GlassCard:margin container)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { SettingsRow } from './SettingsRow';
import type { SettingsSectionData, SettingsItem } from '../types/profile.types';

interface SettingsSectionProps {
  section: SettingsSectionData;
}

export function SettingsSection({ section }: SettingsSectionProps) {
  const router = useRouter();
  const toast  = useToast();

  const handlePress = (item: SettingsItem) => {
    if (item.onPress) {
      item.onPress();
    } else if (item.route) {
      router.push(item.route as any);
    } else {
      toast.info('Coming soon');
    }
  };

  return (
    <View style={styles.wrapper}>
      {/* Section label: uppercase 12px 700 letter-spacing 0.6 #6B7FA3 */}
      <Text style={styles.sectionLabel}>{section.title.toUpperCase()}</Text>

      {/* Each item = its own GlassCard (blue border) with 8px gap */}
      <View style={styles.cardsColumn}>
        {section.items.map((item) => (
          <View key={item.id} style={styles.glassCard}>
            <SettingsRow
              iconName={item.icon}
              title={item.label}
              subtitle={item.subtitle}
              onPress={() => handlePress(item)}
              isLast            // single-row card → no bottom divider
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 0,
  },
  // Section label — 4px horizontal padding per Figma
  sectionLabel: {
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#6B7FA3',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  // Container: 8px gap between the individual GlassCards
  cardsColumn: {
    gap: 8,
  },
  // GlassCard — blue border variant (rgba 22,59,115,0.1)
  glassCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
    overflow: 'hidden',
  },
});