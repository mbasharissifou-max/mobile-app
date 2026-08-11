import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MenuRow } from './MenuRow';
import { useToast } from '@/shared/hooks/useToast';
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
    <View style={styles.wrapper}>
      <Text style={styles.sectionHeader}>{section.title}</Text>
      <View style={styles.card}>
        {section.items.map((item, index) => (
          <View key={item.id} style={styles.rowWrapper}>
            <MenuRow item={item} onPress={() => handlePress(item)} />
            {index < section.items.length - 1 && (
              <View style={styles.divider} />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 0,
  },
  sectionHeader: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#6B7A99',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  rowWrapper: {
    flexDirection: 'column',
    alignSelf: 'stretch',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(22,59,115,0.06)',
    // Matches the left alignment of the text: 16 (padding) + 36 (icon) + 12 (gap)
    marginLeft: 64, 
    marginRight: 16,
  },
});