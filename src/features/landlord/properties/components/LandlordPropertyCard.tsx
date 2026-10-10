// src/features/landlord/properties/components/LandlordPropertyCard.tsx
//
// Matches the Figma GlassCard layout:
//
//  ┌──────────────────────────────────────┐
//  │  [Property image — 160px tall]       │
//  │  ● Verified badge (top-left)         │
//  │  ● Status badge  (top-right)         │
//  │  📍 342 views  👁 18 inquiries (btm) │
//  ├──────────────────────────────────────┤
//  │  Title              $1,850/mo        │
//  │  📍 1247 Elmwood Ave, San Antonio    │
//  │  [3 Beds] [2 Baths] [1,420 sqft]    │
//  │  ─────────────────────────────────  │
//  │  [View] [Edit] [Duplicate] [Share] [Delete] │
//  └──────────────────────────────────────┘

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import type { LandlordProperty } from '../types/property.types';
import PropertyStatusBadge  from './PropertyStatusBadge';
import PropertyFeatureChips from './PropertyFeatureChips';
import PropertyCardActions  from './PropertyCardActions';

interface Props {
  property:    LandlordProperty;
  onView:      () => void;
  onEdit:      () => void;
  onDelete:    () => void;
  onDuplicate: () => void;
  onShare:     () => void;
}

export default function LandlordPropertyCard({
  property,
  onView,
  onEdit,
  onDelete,
  onDuplicate,
  onShare,
}: Props) {
  const fullAddress = `${property.address}, ${property.city}, ${property.state} ${property.zip}`;

  return (
    <View style={styles.card}>
      {/* ── Image section ─────────────────────────────────── */}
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

        {/* Dark gradient overlay — fades in from bottom */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)']}
          style={styles.gradient}
          pointerEvents="none"
        />

        {/* Verified badge — top-left, only if verified */}
        {property.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="shield-checkmark" size={11} color="#FFFFFF" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}

        {/* Status badge — top-right */}
        <View style={styles.statusBadgeWrap}>
          <PropertyStatusBadge status={property.status} />
        </View>

        {/* View / inquiry counts — bottom-right overlay */}
        <View style={styles.statsOverlay}>
          <View style={styles.statItem}>
            <Ionicons name="eye-outline" size={12} color="rgba(255,255,255,0.9)" />
            <Text style={styles.statOverlayText}>{property.viewCount}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="chatbubble-outline" size={12} color="rgba(255,255,255,0.9)" />
            <Text style={styles.statOverlayText}>{property.inquiryCount}</Text>
          </View>
        </View>
      </View>

      {/* ── Card body ─────────────────────────────────────── */}
      <View style={styles.body}>
        {/* Title + price row */}
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>
          <Text style={styles.price}>{property.priceDisplay}</Text>
        </View>

        {/* Address */}
        <View style={styles.addressRow}>
          <Ionicons name="location-outline" size={12} color="#6B7FA3" />
          <Text style={styles.addressText} numberOfLines={1}>
            {fullAddress}
          </Text>
        </View>

        {/* Beds / Baths / Sqft */}
        <PropertyFeatureChips
          beds={property.beds}
          baths={property.baths}
          sqft={property.sqft}
        />

        {/* Action buttons */}
        <PropertyCardActions
          onView={onView}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
          onShare={onShare}
          onDelete={onDelete}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  // GlassCard container
  card: {
    backgroundColor: '#ffffff',
    borderWidth:     1,
    borderColor:     '#ffffff',
    borderRadius:    16,
    overflow:        'hidden',
    shadowOffset:    { width: 0, height: 8 },
    shadowOpacity:   0.12,
    shadowRadius:    32,
    elevation:       6,
  },

  // ── Image ────────────────────────────────────────────────
  imageContainer: {
    width:    '100%',
    height:   160,
    position: 'relative',
  },
  image: {
    width:  '100%',
    height: '100%',
  },

  // Verified badge — top-left
  verifiedBadge: {
    position:        'absolute',
    top:             12,
    left:            12,
    flexDirection:   'row',
    alignItems:      'center',
    gap:             4,
    backgroundColor: 'rgba(34,197,94,0.9)',
    paddingHorizontal: 8,
    paddingVertical:   4,
    borderRadius:    999,
  },
  verifiedText: {
    color:      '#FFFFFF',
    fontSize:   10,
    fontWeight: '700',
    lineHeight: 15,
  },

  // Status badge wrapper — top-right
  statusBadgeWrap: {
    position: 'absolute',
    top:      12,
    right:    12,
  },

  // Stats overlay — bottom-right
  statsOverlay: {
    position:      'absolute',
    bottom:        12,
    right:         12,
    flexDirection: 'row',
    alignItems:    'center',
    gap:           8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           4,
  },
  statOverlayText: {
    color:      'rgba(255,255,255,0.9)',
    fontSize:   12,
    fontWeight: '500',
    lineHeight: 16,
  },

  // ── Body ─────────────────────────────────────────────────
  body: {
    padding: 16,
  },

  titleRow: {
    flexDirection:  'row',
    alignItems:     'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    flex:       1,
    color:      '#1A2A3A',
    fontSize:   16,
    fontWeight: '700',
    lineHeight: 24,
    paddingRight: 8,
  },
  price: {
    color:      '#163B73',
    fontSize:   16,
    fontWeight: '700',
    lineHeight: 24,
  },

  addressRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           4,
    paddingTop:    4,
  },
  addressText: {
    flex:       1,
    color:      '#6B7FA3',
    fontSize:   12,
    fontWeight: '400',
    lineHeight: 16,
  },
});
