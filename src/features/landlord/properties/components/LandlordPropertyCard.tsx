// src/features/landlord/properties/components/LandlordPropertyCard.tsx
import React from 'react';
import { View, Text, Image, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { LandlordProperty } from '../types/property.types';
import PropertyStatusBadge from './PropertyStatusBadge';

interface Props {
  property: LandlordProperty;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onCopy?: () => void; // FIX: Added onCopy prop
}

export default function LandlordPropertyCard({ property, onView, onEdit, onDelete, onCopy }: Props) {
  const { width } = useWindowDimensions();
  const scale = width / 393;

  return (
    <View style={styles.card}>
      {property.status === 'rejected' && property.rejectionReason && (
        <View style={styles.rejectionBanner}>
          <Ionicons name="alert-circle" size={16} color={colors.error} />
          <Text style={styles.rejectionText}>{property.rejectionReason}</Text>
        </View>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image source={{ uri: property.images[0] }} style={[styles.thumb, { width: 80 * scale, height: 80 * scale }]} />
        <View style={{ flex: 1, marginLeft: 12 * scale }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
            <Text style={[styles.title, { fontSize: 15 * scale }]} numberOfLines={1}>{property.title}</Text>
            <PropertyStatusBadge status={property.status} />
          </View>
          <Text style={[styles.address, { fontSize: 12 * scale }]}>{property.address}, {property.city}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
            <View style={styles.chip}><Text style={styles.chipText}>{property.priceDisplay}</Text></View>
            <View style={styles.chip}><Text style={styles.chipText}>{property.sqft} sqft</Text></View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
              <Ionicons name="eye-outline" size={14} color={colors.textMuted} />
              <Text style={styles.statText}>{property.viewCount}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
              <Ionicons name="chatbubble-outline" size={14} color={colors.textMuted} />
              <Text style={styles.statText}>{property.inquiryCount}</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={[styles.actionRow, { marginTop: 10 * scale }]}>
        <Pressable onPress={onView} style={styles.actionBtn}><Ionicons name="eye-outline" size={18} color={colors.primary} /></Pressable>
        <Pressable onPress={onEdit} style={styles.actionBtn}><Ionicons name="pencil-outline" size={18} color={colors.primary} /></Pressable>
        {/* FIX: Wired up onPress */}
        <Pressable onPress={onCopy} style={styles.actionBtn}><Ionicons name="copy-outline" size={18} color={colors.primary} /></Pressable>
        <Pressable onPress={onDelete} style={styles.actionBtn}><Ionicons name="trash-outline" size={18} color={colors.error} /></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
  },
  rejectionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.errorLight,
    padding: 8,
    borderRadius: 12,
    marginBottom: 10,
    gap: 6,
  },
  rejectionText: {
    color: colors.error,
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  thumb: {
    borderRadius: 16,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  address: {
    color: colors.textSecondary,
  },
  chip: {
    backgroundColor: colors.mutedBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  statText: {
    color: colors.textMuted,
    fontSize: 12,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.mutedBg,
    paddingTop: 10,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.mutedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});