// src/features/landlord/properties/components/PropertyDetailHero.tsx
//
// Figma "Container" (image section, 393×260px):
//   - Full-bleed property image
//   - Black gradient overlay (0% top → 60% bottom)
//   - Back button  — top-left  (left:20, top:48)  36×36 white circle
//   - Share button — top-right (left:332, top:48) 36×36 white circle
//   - Image pagination dots  — absolute left:20, top:174
//   - Title + badges + price — absolute left:20, top:198 (bottom section)

import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import PropertyStatusBadge from './PropertyStatusBadge';
import type { LandlordProperty } from '../types/property.types';

interface Props {
  property: LandlordProperty;
  onBack:   () => void;
  onShare:  () => void;
}

const IMAGE_HEIGHT = 260;

export default function PropertyDetailHero({
  property,
  onBack,
  onShare,
}: Props) {
  const insets = useSafeAreaInsets();
  // Figma places back/share at top:48 — treat that as the safe-area top
  const btnTop = Math.max(insets.top, 48);

  return (
    <View style={styles.container}>
      {/* ── Property image ─────────────────────────────── */}
      <Image
        source={{ uri: property.images[0] }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* ── Gradient overlay ───────────────────────────── */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      {/* ── Back button ────────────────────────────────── */}
      <Pressable
        onPress={onBack}
        style={[styles.iconBtn, { top: btnTop, left: 20 }]}
      >
        <Ionicons name="arrow-back" size={18} color="#163B73" />
      </Pressable>

      {/* ── Share button ───────────────────────────────── */}
      <Pressable
        onPress={onShare}
        style={[styles.iconBtn, { top: btnTop, right: 20 }]}
      >
        <Ionicons name="share-outline" size={16} color="#163B73" />
      </Pressable>

      {/* ── Pagination dots ────────────────────────────── */}
      <View style={styles.dotsRow}>
        <View style={styles.dotActive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
      </View>

      {/* ── Title / badges / price row ─────────────────── */}
      <View style={styles.infoRow}>
        {/* Left: badges + title */}
        <View style={styles.infoLeft}>
          {/* Badges row */}
          <View style={styles.badgesRow}>
            {property.isVerified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
            <PropertyStatusBadge status={property.status} />
          </View>
          {/* Title */}
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>
        </View>

        {/* Right: Monthly + price */}
        <View style={styles.priceWrap}>
          <Text style={styles.priceLabel}>Monthly</Text>
          <Text style={styles.price}>
            ${property.price.toLocaleString()}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width:    '100%',
    height:   IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width:  '100%',
    height: IMAGE_HEIGHT,
  },

  // Floating buttons
  iconBtn: {
    position:       'absolute',
    width:          36,
    height:         36,
    borderRadius:   20,
    backgroundColor:'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems:     'center',
  },

  // Pagination dots — top:174 in Figma
  dotsRow: {
    position:      'absolute',
    left:          20,
    top:           174,
    flexDirection: 'row',
    gap:           6,
    alignItems:    'center',
  },
  dotActive: {
    width:        24,
    height:       6,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  dotInactive: {
    width:        8,
    height:       6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },

  // Info row — sits at bottom of image (top:198 = 174+12+padding)
  infoRow: {
    position:       'absolute',
    left:           20,
    right:          20,
    bottom:         16,
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'flex-end',
  },
  infoLeft: {
    flex: 1,
    paddingRight: 8,
  },
  badgesRow: {
    flexDirection: 'row',
    gap:           8,
    marginBottom:  4,
  },
  verifiedBadge: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    paddingHorizontal: 8,
    paddingVertical:   2,
    borderRadius:      999,
  },
  verifiedText: {
    color:      '#16A34A',
    fontSize:   12,
    fontWeight: '600',
    lineHeight: 16,
  },
  title: {
    color:      '#FFFFFF',
    fontSize:   20,
    fontWeight: '700',
    lineHeight: 28,
  },

  // Price
  priceWrap: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    color:      'rgba(255,255,255,0.7)',
    fontSize:   12,
    fontWeight: '400',
    lineHeight: 16,
    textAlign:  'right',
  },
  price: {
    color:      '#FFFFFF',
    fontSize:   20,
    fontWeight: '700',
    lineHeight: 28,
    textAlign:  'right',
  },
});
