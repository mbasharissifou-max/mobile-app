import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MenuRow } from './MenuRow';
import { useToast } from '@/shared/hooks/useToast';
import { colors } from '@/shared/theme/colors';
import type { MenuSectionData, MenuItem } from '../types/profile.types';

interface MenuSectionProps {
  section: MenuSectionData;
}

export function MenuSection({ section }: MenuSectionProps) {
  const router = useRouter();
  const toast = useToast();

  const handlePress = (item: MenuItem) => {
    if (item.route) {
      router.push(item.route as any);
    } else if (item.onPress) {
      item.onPress();
    } else {
      toast.info('Coming soon');
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{section.title}</Text>
      {section.items.map((item, index) => (
        <View key={item.id}>
          <MenuRow item={item} onPress={() => handlePress(item)} />
          {index < section.items.length - 1 && <View style={styles.divider} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 0,
  },
  title: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginLeft: 48,
  },
});