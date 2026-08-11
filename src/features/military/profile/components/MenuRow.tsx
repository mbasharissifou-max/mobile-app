import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { MenuItem } from '../types/profile.types';

interface MenuRowProps {
  item: MenuItem;
  onPress: () => void;
}

export function MenuRow({ item, onPress }: MenuRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View style={styles.row}>
        <View style={[styles.iconBg, { backgroundColor: item.iconBg }]}>
          <Ionicons name={item.icon as any} size={18} color={item.iconColor} />
        </View>
        
        <Text style={styles.label}>{item.label}</Text>
        
        {item.badge !== undefined && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.badge}</Text>
          </View>
        )}
        
        <Ionicons name="chevron-forward" size={16} color="#C7D2E8" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12, // Explicit margin instead of gap for absolute stability
  },
  label: {
    flex: 1, // Crucial: This forces the text to take up remaining space, pushing the badge/chevron to the right
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#0D1B2E',
  },
  badge: {
    backgroundColor: '#F4C542',
    borderRadius: 12, // More rounded pill shape
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8, // Spacing between the badge and the chevron
  },
  badgeText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    color: '#0D1B2E',
  },
});