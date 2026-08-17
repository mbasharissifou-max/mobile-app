// src/features/landlord/properties/components/PropertyDetailAmenities.tsx
//
// Figma amenity chips:
//   bg rgba(22,59,115,0.063)  borderRadius 999
//   padding 6px 12px  gap 6px (icon + text)
//   text: Inter 12 600 #163B73
//   icon: 11×11 (snowflake / parking / paw etc.) — we use Ionicons

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Map amenity label → closest Ionicons icon
const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  'A/C':              'snow-outline',
  'Parking':          'car-outline',
  'Laundry In-Unit':  'shirt-outline',
  'Laundry On-Site':  'shirt-outline',
  'Pool':             'water-outline',
  'Gym':              'barbell-outline',
  'Pet Friendly':     'paw-outline',
  'Furnished':        'bed-outline',
  'Dishwasher':       'fast-food-outline',
  'Balcony':          'home-outline',
  'Storage':          'archive-outline',
  'Garage':           'car-sport-outline',
  'Military Discount':'shield-checkmark-outline',
};

interface Props {
  amenities: string[];
}

export default function PropertyDetailAmenities({ amenities }: Props) {
  return (
    <View>
      <Text style={styles.heading}>Amenities</Text>
      <View style={styles.chipsWrap}>
        {amenities.map((name) => (
          <View key={name} style={styles.chip}>
            <Ionicons
              name={ICON_MAP[name] ?? 'checkmark-circle-outline'}
              size={11}
              color="#163B73"
            />
            <Text style={styles.chipText}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    color:        '#1A2A3A',
    fontSize:     14,
    fontWeight:   '700',
    lineHeight:   20,
    marginBottom: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap:      'wrap',
    gap:           8,
  },
  chip: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:             6,
    backgroundColor: 'rgba(22,59,115,0.063)',
    borderRadius:    999,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  chipText: {
    color:      '#163B73',
    fontSize:   12,
    fontWeight: '600',
    lineHeight: 16,
  },
});
