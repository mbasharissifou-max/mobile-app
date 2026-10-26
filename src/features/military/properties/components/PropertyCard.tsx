import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/shared/theme/colors';
import type { Property } from '../types/property.types';

interface PropertyCardProps {
  property: Property;
  onSave: () => void;
  onPress: () => void;
}

const StarRating = ({ count = 5 }: { count?: number }) => (
  <View style={styles.stars}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Ionicons
        key={i}
        name="star"
        size={14}
        color={i < count ? '#F4C542' : '#CBD5E1'}
      />
    ))}
  </View>
);

export function PropertyCard({ property, onSave, onPress }: PropertyCardProps) {
  return (
    <View style={styles.card}>
      {/* ── IMAGE ── */}
      <View style={styles.imageContainer}>
        {property.images[0] ? (
          <Image
            source={{ uri: property.images[0] }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.image, { backgroundColor: '#E2E8F0' }]} />
        )}

        {/* Dark gradient at bottom */}
        <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={StyleSheet.absoluteFill}
        />

        {/* Top-left badges */}
        <View style={styles.badgeStack}>
          {property.verified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="shield-checkmark" size={10} color="#163B73" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
          <View style={styles.militaryBadge}>
            <Text style={styles.militaryText}>⭐ Military</Text>
          </View>
        </View>

        {/* Heart button */}
        <Pressable style={styles.saveButton} onPress={onSave} hitSlop={8}>
          <Ionicons
            name={property.isSaved ? 'heart' : 'heart-outline'}
            size={16}
            color={property.isSaved ? '#EF4444' : '#9CA3AF'}
          />
        </Pressable>

        {/* Price */}
        <Text style={styles.price}>{property.priceDisplay}</Text>
      </View>

      {/* ── CONTENT ── */}
      <View style={styles.content}>

        {/* Name + Stars */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{property.name}</Text>
          <StarRating count={5} />
        </View>

        {/* Address */}
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={12} color="#99A1AF" />
          <Text style={styles.address} numberOfLines={1}>{property.location}</Text>
        </View>

        {/* Distance to base */}
        {property.baseDistance > 0 && !!property.baseName && (
          <View style={styles.infoRow}>
            <Ionicons name="navigate" size={12} color="#163B73" />
            <Text style={styles.distance}>~{property.baseDistance} mi to {property.baseName}</Text>
          </View>
        )}

        {/* Beds / Baths / Sqft */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="bed-outline" size={14} color="#275DAD" />
            <Text style={styles.statText}>{property.beds} Beds</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="shower" size={14} color="#275DAD" />
            <Text style={styles.statText}>{property.baths} Baths</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="ruler-square" size={14} color="#275DAD" />
            <Text style={styles.statText}>{property.sqft.toLocaleString()} ft²</Text>
          </View>
        </View>

        {/* Available date */}
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={12} color="#99A1AF" />
          <Text style={styles.availText}>Available {property.availableFrom}</Text>
        </View>

        {/* Utilities included pills */}
        <View style={styles.pillsRow}>
          <View style={styles.pill}><Text style={styles.pillText}>Water incl.</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>Trash incl.</Text></View>
          {property.furnished && (
            <View style={styles.pill}><Text style={styles.pillText}>Internet incl.</Text></View>
          )}
        </View>

        {/* School / Landlord / Military scores */}
        <View style={styles.scoreBar}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreEmoji}>🏫</Text>
            <Text style={styles.scoreValue}>8.2</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreEmoji}>🏠</Text>
            <Text style={styles.scoreValue}>4.7</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreEmoji}>👤</Text>
            <Text style={styles.scoreValue}>4.9</Text>
          </View>
        </View>

        {/* Amenities row */}
        <View style={styles.amenitiesRow}>
          <View style={styles.amenityItem}>
            <Ionicons name="car-outline" size={12} color="#6A7282" />
            <Text style={styles.amenityText}>Parking</Text>
          </View>
          <View style={styles.amenityItem}>
            <Ionicons name="paw-outline" size={12} color="#6A7282" />
            <Text style={styles.amenityText}>Pets OK</Text>
          </View>
          <View style={styles.amenityItem}>
            <MaterialCommunityIcons name="washing-machine" size={12} color="#6A7282" />
            <Text style={styles.amenityText}>Laundry</Text>
          </View>
          <View style={styles.amenityItem}>
            <MaterialCommunityIcons name="air-conditioner" size={12} color="#6A7282" />
            <Text style={styles.amenityText}>A/C</Text>
          </View>
        </View>

        {/* View Details Button */}
        <Pressable onPress={onPress} style={styles.detailsButton}>
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.detailsGradient}
          >
            <Text style={styles.detailsText}>View Details</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 6,
  },

  // Image
  imageContainer: {
    height: 208,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeStack: {
    position: 'absolute',
    top: 12,
    left: 12,
    gap: 4,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 8,
    gap: 4,
  },
  verifiedText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
  },
  militaryBadge: {
    backgroundColor: 'rgba(244,197,66,0.95)',
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  militaryText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#6B4A00',
  },
  saveButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  price: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },

  // Content
  content: {
    padding: 16,
    gap: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#101828',
    marginRight: 8,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  address: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#99A1AF',
    flex: 1,
  },
  distance: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#4A5565',
  },
  availText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#99A1AF',
  },

  // Pills
  pillsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
    marginTop: 4,
  },
  pill: {
    backgroundColor: '#F0FDF4',
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  pillText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#008236',
  },

  // Score bar
  scoreBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 16,
    marginTop: 4,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreEmoji: {
    fontSize: 12,
    color: '#6A7282',
  },
  scoreValue: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#364153',
  },

  // Amenities
  amenitiesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  amenityText: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#6A7282',
  },

  // Button
  detailsButton: {
    marginTop: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  detailsGradient: {
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 6,
  },
  detailsText: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});
