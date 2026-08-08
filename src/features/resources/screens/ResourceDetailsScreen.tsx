import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useResourceDetails } from '../hooks/useResourceDetails';
import { CATEGORY_TABS } from '../constants/resourcesData';
import { colors } from '@/shared/theme/colors';

export default function ResourceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { resource, handleCall, handleDirections, handleWebsite } =
    useResourceDetails(id);

  if (!resource) {
    return (
      <ScreenWrapper safeTop={false}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Resource not found</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  const tab = CATEGORY_TABS.find((t) => t.id === resource.category);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {resource.name}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Category Icon Header */}
        <View style={styles.categorySection}>
          <View style={[styles.categoryCircle, { backgroundColor: tab?.color || colors.primary }]}>
            <Text style={styles.categoryEmoji}>{tab?.emoji || '📍'}</Text>
          </View>
          <Text style={styles.resourceName}>{resource.name}</Text>
          <View style={[styles.categoryBadge, { backgroundColor: tab?.color || colors.primary }]}>
            <Text style={styles.categoryBadgeText}>{tab?.label || resource.category}</Text>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.card}>
          {/* Address */}
          <View style={styles.infoRow}>
            <Ionicons name="location" size={18} color={colors.textSecondary} />
            <Text style={styles.infoText}>{resource.address}</Text>
          </View>

          {/* Phone */}
          <Pressable style={styles.infoRow} onPress={handleCall}>
            <Ionicons name="call" size={18} color={colors.primary} />
            <Text style={[styles.infoText, styles.linkText]}>{resource.phone}</Text>
          </Pressable>

          {/* Website */}
          {resource.website && (
            <Pressable style={styles.infoRow} onPress={handleWebsite}>
              <Ionicons name="globe" size={18} color={colors.primary} />
              <Text style={[styles.infoText, styles.linkText]} numberOfLines={1}>
                {resource.website}
              </Text>
            </Pressable>
          )}

          {/* Hours */}
          <View style={styles.infoRow}>
            <Ionicons name="time" size={18} color={colors.textSecondary} />
            <Text style={styles.infoText}>{resource.hours}</Text>
          </View>

          {/* Distance */}
          {resource.distance > 0 && (
            <View style={styles.infoRow}>
              <Ionicons name="navigate" size={18} color={colors.primary} />
              <Text style={styles.infoText}>
                {resource.distance} mi from base
              </Text>
            </View>
          )}
        </View>

        {/* About */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.description}>{resource.description}</Text>
        </View>

        {/* Get Directions Button */}
        <Pressable style={styles.directionsButton} onPress={handleDirections}>
          <Ionicons name="map" size={20} color="#FFFFFF" />
          <Text style={styles.directionsButtonText}>Get Directions</Text>
        </Pressable>

        {/* Spacer */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  categorySection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  categoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryEmoji: {
    fontSize: 28,
  },
  resourceName: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  categoryBadge: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  linkText: {
    color: colors.primary,
    fontFamily: 'Inter_500Medium',
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    lineHeight: 22,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
  },
  directionsButtonText: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  goBack: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
});