// src/features/landlord/properties/components/PropertyFeatureChips.tsx
//
// Figma: background #EEF3FA, text #275DAD, font 12/500, borderRadius 16, padding 4 8

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  beds:  number;
  baths: number;
  sqft:  number;
}

export default function PropertyFeatureChips({ beds, baths, sqft }: Props) {
  const chips = [
    `${beds} Bed${beds !== 1 ? 's' : ''}`,
    `${baths} Bath${baths !== 1 ? 's' : ''}`,
    `${sqft.toLocaleString()} sqft`,
  ];

  return (
    <View style={styles.row}>
      {chips.map((chip) => (
        <View key={chip} style={styles.chip}>
          <Text style={styles.chipText}>{chip}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection:  'row',
    gap:            12,
    alignItems:     'center',
    paddingTop:     12,
    paddingBottom:  12,
  },
  chip: {
    backgroundColor: '#EEF3FA',
    borderRadius:    16,
    paddingHorizontal: 8,
    paddingVertical:   4,
  },
  chipText: {
    color:      '#275DAD',
    fontSize:   12,
    fontWeight: '500',
    lineHeight: 16,
  },
});
