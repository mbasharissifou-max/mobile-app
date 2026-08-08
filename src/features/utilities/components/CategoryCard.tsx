import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { CategoryInfo } from '../types/utility.types';

interface CategoryCardProps {
  category: CategoryInfo;
  onPress: () => void;
}

const STATUS_CONFIG = {
  connected: { label: 'Connected', color: '#22C55E' },
  not_connected: { label: 'Not Connected', color: colors.textSecondary },
  pending: { label: 'Pending', color: '#F59E0B' },
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const statusConfig = STATUS_CONFIG[category.status];

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Icon */}
      <View style={[styles.iconBox, { backgroundColor: category.gradient }]}>
        <Ionicons name={category.icon as any} size={24} color="#FFFFFF" />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.providerCount}>
          {category.providerCount} providers available
        </Text>
      </View>

      {/* Status */}
      <View style={[styles.statusBadge, { backgroundColor: statusConfig.color }]}>
        <Text style={styles.statusText}>{statusConfig.label}</Text>
      </View>

      {/* Chevron */}
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  providerCount: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
});