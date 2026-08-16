import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { UtilityHomeCategory } from '../types/utility.types';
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
      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.emoji}>{category.emoji}</Text>
          {category.status && category.statusLabel ? (
            <UtilityStatusPill
              label={category.statusLabel}
              variant={category.status === 'connected' ? 'success' : 'pending'}
            />
          ) : null}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.name}>{category.name}</Text>
          <Text style={styles.description} numberOfLines={1}>
            {category.description}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>{category.priceRange}</Text>
          <Ionicons name="chevron-forward" size={14} color="#275DAD" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    marginHorizontal: 6, // Prevents left/right touching
    marginBottom: 12,   // Forces vertical gap between top and bottom rows
  },

  pressed: {
    opacity: 0.78,
  },

  card: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    height: 160,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 28,
  },

  textContainer: {
    marginTop: 8,
  },

  name: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    lineHeight: 20,
    color: '#163B73',
  },

  description: {
    marginTop: 2,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#99A1AF',
  },

  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },

  price: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
    color: '#275DAD',
  },
});