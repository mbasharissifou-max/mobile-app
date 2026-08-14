import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { UtilityHomeCategory } from '../types/utility.types';
import { GlassCard } from './GlassCard';
import { UtilityStatusPill } from './UtilityStatusPill';

interface CategoryCardProps {
  category: UtilityHomeCategory;
  onPress: () => void;
}

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <GlassCard style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.emoji}>{category.emoji}</Text>
          {category.status && category.statusLabel ? (
            <UtilityStatusPill
              label={category.statusLabel}
              variant={category.status === 'connected' ? 'success' : 'pending'}
            />
          ) : null}
        </View>

        <Text style={styles.name}>{category.name}</Text>

        <Text style={styles.description} numberOfLines={1}>
          {category.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{category.priceRange}</Text>
          <Ionicons name="chevron-forward" size={14} color="#275DAD" />
        </View>
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    height: '100%',   // fills the cardWrapper which fills the row height
  },

  pressed: {
    opacity: 0.78,
  },

  card: {
    flex: 1,
    padding: 16,
  },

  topRow: {
    height: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  emoji: {
    fontSize: 30,
    lineHeight: 36,
  },

  name: {
    marginTop: 8,
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 21,
    color: '#163B73',
  },

  description: {
    marginTop: 2,
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    color: '#99A1AF',
  },

  footer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  price: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#275DAD',
  },
});