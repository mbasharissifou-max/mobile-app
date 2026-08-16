import React from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from '@/features/military/utilities/components/GlassCard';
import { colors } from '@/shared/theme/colors';
import { CATEGORY_TABS } from '../constants/resourcesData';
import type { Resource } from '../types/resource.types';

// Per-category gradient colours pulled from the Figma spec
const CATEGORY_GRADIENTS: Record<string, [string, string]> = {
  schools:   ['#1A3A5C', 'rgba(26,58,92,0.67)'],
  hospitals: ['#1E4B8F', 'rgba(30,75,143,0.67)'],
  hotels:    ['#275DAD', 'rgba(39,93,173,0.67)'],
  childcare: ['#F4C542', 'rgba(244,197,66,0.67)'],
  storage:   ['#4A7CC7', 'rgba(74,124,199,0.67)'],
  emergency: ['#C0392B', 'rgba(192,57,43,0.67)'],
};

interface ResourceCardProps {
  resource: Resource;
  onPress: () => void;
  onNavigate: () => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name="star"
          size={11}
          color={i <= Math.round(rating) ? '#F4C542' : '#E5E7EB'}
        />
      ))}
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
}

export function ResourceCard({ resource, onPress, onNavigate }: ResourceCardProps) {
  const tab = CATEGORY_TABS.find((t) => t.id === resource.category);
  const gradient = CATEGORY_GRADIENTS[resource.category] ?? ['#163B73', 'rgba(22,59,115,0.67)'];

  // Deterministic fake rating from resource id
  const rating = 3.8 + (resource.id.charCodeAt(resource.id.length - 1) % 12) / 10;

  return (
    <GlassCard style={styles.card}>
      {/* ── Banner ── */}
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.banner}
      >
        {/* Open Now pill — top right */}
        <View style={styles.openNowPill}>
          <Text style={styles.openNowText}>Open Now</Text>
        </View>

        {/* Category label — bottom left */}
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{tab?.label ?? resource.category}</Text>
        </View>
      </LinearGradient>

      {/* ── Info ── */}
      <View style={styles.info}>
        {/* Name + rating row */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{resource.name}</Text>
          <StarRating rating={rating} />
        </View>

        {/* Distance + hours row */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={10} color={colors.textMuted} />
            <Text style={styles.metaText}>
              {resource.distance > 0 ? `${resource.distance} mi` : 'National'}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={10} color={colors.textMuted} />
            <Text style={styles.metaText}>{resource.hours}</Text>
          </View>
        </View>

        {/* Buttons row */}
        <View style={styles.btnRow}>
          <Pressable style={styles.navigateBtn} onPress={onNavigate}>
            <Ionicons name="navigate" size={11} color="#FFFFFF" />
            <Text style={styles.navigateBtnText}>Navigate</Text>
          </Pressable>
          <Pressable style={styles.detailsBtn} onPress={onPress}>
            <Text style={styles.detailsBtnText}>View Details</Text>
          </Pressable>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },

  // Banner
  banner: {
    height: 112,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    padding: 0,
  },
  openNowPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  openNowText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#008236',
  },
  categoryPill: {
    position: 'absolute',
    bottom: 8,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },

  // Info section
  info: {
    padding: 12,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: colors.primary,
    paddingRight: 8,
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    marginLeft: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textMuted,
  },

  // Buttons
  btnRow: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 10,
  },
  navigateBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    backgroundColor: colors.primary,
    borderRadius: 20,
  },
  navigateBtnText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  detailsBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: 'rgba(22,59,115,0.1)',
    borderRadius: 20,
  },
  detailsBtnText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    textAlign: 'center',
  },
});