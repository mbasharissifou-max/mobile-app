// src/features/military/properties/components/detail/PropertyLocationSection.tsx
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SectionBlock } from './SectionBlock';
import type { Property } from '../../types/property.types';

interface PropertyLocationSectionProps {
  property: Pick<Property, 'location' | 'baseDistance' | 'baseName'>;
}

export function PropertyLocationSection({ property }: PropertyLocationSectionProps) {
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(property.location)}`;

  const handleNavigate = () => Linking.openURL(mapsUrl);
  const handleViewOnMaps = () => Linking.openURL(mapsUrl);

  return (
    <SectionBlock label="Location" withCard={false}>
      <View style={styles.glassCard}>
        {/* Map area */}
        <View style={styles.mapArea}>
          <LinearGradient
            colors={['rgba(22,59,115,0.2)', 'transparent']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          {/* Address pill */}
          <View style={styles.addressPill}>
            <Text style={styles.addressText} numberOfLines={1}>
              📍 {property.location}
            </Text>
          </View>
          {/* Map placeholder grid lines */}
          <View style={styles.mapPlaceholder} pointerEvents="none">
            {Array.from({ length: 5 }).map((_, i) => (
              <View key={`h${i}`} style={[styles.gridLine, styles.gridLineH, { top: `${(i + 1) * 16}%` as any }]} />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <View key={`v${i}`} style={[styles.gridLine, styles.gridLineV, { left: `${(i + 1) * 16}%` as any }]} />
            ))}
          </View>
        </View>

        {/* Navigate / View on Maps buttons */}
        <View style={styles.buttonRow}>
          <Pressable style={styles.navigateBtn} onPress={handleNavigate}>
            <Ionicons name="navigate-outline" size={14} color="#FFFFFF" />
            <Text style={styles.navigateText}>Navigate</Text>
          </Pressable>
          <Pressable style={styles.mapsBtn} onPress={handleViewOnMaps}>
            <Ionicons name="map-outline" size={14} color="#364153" />
            <Text style={styles.mapsText}>View on Maps</Text>
          </Pressable>
        </View>

        {/* Distance chip */}
        {property.baseDistance > 0 && !!property.baseName && (
          <View style={styles.distanceChip}>
            <Ionicons name="navigate-outline" size={16} color="#163B73" />
            <Text style={styles.distanceText}>
              ~{property.baseDistance} mi (straight line) to {property.baseName}
            </Text>
          </View>
        )}
      </View>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  glassCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  /* Map */
  mapArea: {
    width: '100%',
    height: 160,
    backgroundColor: '#C8D8EC',
    opacity: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholder: {
    ...StyleSheet.absoluteFill,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: 'rgba(22,59,115,0.08)',
  },
  gridLineH: {
    left: 0,
    right: 0,
    height: 1,
  },
  gridLineV: {
    top: 0,
    bottom: 0,
    width: 1,
  },
  addressPill: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    maxWidth: '85%',
  },
  addressText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },

  /* Buttons */
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
  },
  navigateBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    backgroundColor: '#163B73',
    borderRadius: 20,
  },
  navigateText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
  },
  mapsBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  mapsText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#364153',
  },

  /* Distance chip */
  distanceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 12,
    marginBottom: 12,
    backgroundColor: 'rgba(22, 59, 115, 0.05)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  distanceText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },
});
