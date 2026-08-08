import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { Property } from '../types/property.types';

interface PropertyCardProps {
  property: Property;
  onSave: () => void;
  onPress: () => void;
}

export function PropertyCard({ property, onSave, onPress }: PropertyCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: property.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Verified Badge */}
        {property.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={12} color="#FFFFFF" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}

        {/* Save Button */}
        <Pressable
          style={styles.saveButton}
          onPress={onSave}
          hitSlop={8}
        >
          <Ionicons
            name={property.isSaved ? 'heart' : 'heart-outline'}
            size={20}
            color={property.isSaved ? colors.accent : '#FFFFFF'}
          />
        </Pressable>

        {/* Price Overlay */}
        <View style={styles.priceOverlay}>
          <Text style={styles.priceText}>{property.priceDisplay}</Text>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {property.name}
        </Text>

        {/* Location Row */}
        <View style={styles.locationRow}>
          <Ionicons name="location" size={14} color={colors.textSecondary} />
          <Text style={styles.locationText} numberOfLines={1}>
            {property.location}
          </Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="bed-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.statText}>{property.beds} bd</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="shower" size={14} color={colors.textSecondary} />
            <Text style={styles.statText}>{property.baths} ba</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="resize-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.statText}>{property.sqft.toLocaleString()} sqft</Text>
          </View>
        </View>

        {/* Distance Badge */}
        <View style={styles.distanceBadge}>
          <Ionicons name="navigate" size={12} color={colors.primary} />
          <Text style={styles.distanceText}>
            {property.baseDistance} mi from base
          </Text>
        </View>

        {/* Footer Row */}
        <View style={styles.footerRow}>
          <Text
            style={[
              styles.availabilityText,
              property.availableFrom === 'Available Now' && styles.availableNow,
            ]}
          >
            {property.availableFrom === 'Available Now'
              ? '✓ Available Now'
              : `Available ${property.availableFrom}`}
          </Text>
          <Pressable style={styles.viewButton} onPress={onPress}>
            <Text style={styles.viewButtonText}>View Details</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageContainer: {
    height: 220,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  verifiedBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  saveButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  priceText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  content: {
    padding: 16,
    gap: 8,
  },
  name: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.1)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    gap: 4,
  },
  distanceText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  availabilityText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  availableNow: {
    color: colors.success || '#22C55E',
  },
  viewButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  viewButtonText: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
});