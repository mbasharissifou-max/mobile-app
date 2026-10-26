// src/features/military/properties/components/detail/PropertyInfoCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Property } from '../../types/property.types';

interface PropertyInfoCardProps {
  property: Property;
}

export function PropertyInfoCard({ property }: PropertyInfoCardProps) {
  return (
    <View style={styles.glassCard}>
      {/* Name + Stars */}
      <View style={styles.nameRow}>
        <Text style={styles.name} numberOfLines={2}>
          {property.name}
        </Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Ionicons key={s} name="star" size={14} color="#F4C542" />
          ))}
        </View>
      </View>

      {/* Badges */}
      <View style={styles.badges}>
        {property.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="shield-checkmark-outline" size={10} color="#163B73" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
        <View style={styles.militaryBadge}>
          <Text style={styles.militaryText}>⭐ Military Friendly</Text>
        </View>
        <View style={styles.availableBadge}>
          <Text style={styles.availableText}>✓ Available</Text>
        </View>
      </View>

      {/* Price */}
      <Text style={styles.price}>{property.priceDisplay}</Text>

      {/* Address */}
      <View style={styles.row}>
        <Ionicons name="location-outline" size={12} color="#6A7282" />
        <Text style={styles.locationText} numberOfLines={1}>
          {property.location}
        </Text>
      </View>

      {/* Distance to base */}
      {property.baseDistance > 0 && !!property.baseName && (
        <View style={styles.row}>
          <Ionicons name="navigate-outline" size={12} color="#163B73" />
          <Text style={styles.distanceText}>
            ~{property.baseDistance} mi to {property.baseName}
          </Text>
        </View>
      )}

      {/* Move-in / Lease / Type strip */}
      <View style={styles.infoStrip}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Move-in</Text>
          <Text style={styles.infoValue}>{property.availableFrom}</Text>
        </View>
        <View style={styles.infoDivider} />
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Lease</Text>
          <Text style={styles.infoValue}>{property.leaseMonths} Months</Text>
        </View>
        <View style={styles.infoDivider} />
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Type</Text>
          <Text style={styles.infoValue}>{property.propertyType}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glassCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  /* Name + Stars */
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  name: {
    flex: 1,
    paddingRight: 8,
    fontFamily: 'Inter_900Bold',
    fontSize: 16,
    lineHeight: 20,
    color: '#1A2332',
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingTop: 2,
  },

  /* Badges */
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    paddingTop: 8,
    gap: 6,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 2,
    gap: 4,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 999,
  },
  verifiedText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    color: '#163B73',
  },
  militaryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    backgroundColor: 'rgba(244, 197, 66, 0.2)',
    borderRadius: 999,
  },
  militaryText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    color: '#7A5F00',
  },
  availableBadge: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    backgroundColor: '#F0FDF4',
    borderRadius: 999,
  },
  availableText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    color: '#008236',
  },

  /* Price */
  price: {
    fontFamily: 'Inter_900Black',
    fontSize: 24,
    lineHeight: 32,
    color: '#163B73',
    paddingTop: 12,
  },

  /* Address / distance rows */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 8,
  },
  locationText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6A7282',
  },
  distanceText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },

  /* Info strip */
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 12,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#99A1AF',
    textAlign: 'center',
  },
  infoValue: {
    paddingTop: 2,
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#364153',
    textAlign: 'center',
  },
  infoDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E5E7EB',
  },
});
