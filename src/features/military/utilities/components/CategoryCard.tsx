import React from 'react';

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type {
  UtilityHomeCategory,
} from '../types/utility.types';

import { GlassCard } from './GlassCard';

import {
  UtilityStatusPill,
} from './UtilityStatusPill';

interface CategoryCardProps {
  category: UtilityHomeCategory;

  onPress: () => void;
}

export function CategoryCard({
  category,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.pressable,

        pressed && styles.pressed,
      ]}
    >
      <GlassCard style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.emoji}>
            {category.emoji}
          </Text>

          {category.status &&
          category.statusLabel ? (
            <UtilityStatusPill
              label={
                category.statusLabel
              }
              variant={
                category.status ===
                'connected'
                  ? 'success'
                  : 'pending'
              }
            />
          ) : null}
        </View>

        <Text style={styles.name}>
          {category.name}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={1}
        >
          {category.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>
            {category.priceRange}
          </Text>

          <Ionicons
            name="chevron-forward"
            size={14}
            color="#275DAD"
          />
        </View>
      </GlassCard>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  pressable: {
    width: 170.5, // Match Figma card width precisely
    minWidth: 0,
  },

  pressed: {
    opacity: 0.78,
  },

  card: {
    width: '100%',
    height: 146, // Match Figma card height
    padding: 16,
  },

  topRow: {
    height: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    alignSelf: 'stretch',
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
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
  },

  price: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#275DAD',
  },
});