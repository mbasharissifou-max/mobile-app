import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import { CATEGORY_TABS } from '../constants/resourcesData';
import type { Resource } from '../types/resource.types';

interface ResourceCardProps {
  resource: Resource;
  onPress: () => void;
  onCall: () => void;
}

export function ResourceCard({ resource, onPress, onCall }: ResourceCardProps) {
  const tab = CATEGORY_TABS.find((t) => t.id === resource.category);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Category Icon */}
      <View style={[styles.iconCircle, { backgroundColor: tab?.color || colors.primary }]}>
        <Text style={styles.iconEmoji}>{tab?.emoji || '📍'}</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {resource.name}
        </Text>
        <Text style={styles.address} numberOfLines={1}>
          {resource.address}
        </Text>
        <Text style={styles.hours}>{resource.hours}</Text>
        <Text style={styles.distance}>
          {resource.distance > 0
            ? `${resource.distance} mi from base`
            : 'National service'}
        </Text>
      </View>

      {/* Phone Button */}
      <Pressable style={styles.phoneButton} onPress={onCall} hitSlop={8}>
        <Ionicons name="call-outline" size={20} color={colors.primary} />
      </Pressable>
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
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconEmoji: {
    fontSize: 18,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  address: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  hours: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  distance: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  phoneButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59,130,246,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});