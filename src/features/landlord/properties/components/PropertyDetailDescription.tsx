// src/features/landlord/properties/components/PropertyDetailDescription.tsx
//
// Figma GlassCard (353×199px, padding 16):
//   "Description" — Inter 14 700 #1A2A3A
//   Body text     — Inter 14 400 #6B7FA3 lineHeight 23

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  description: string;
}

export default function PropertyDetailDescription({ description }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Description</Text>
      <Text style={styles.body}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth:     1,
    borderColor:     'rgba(255,255,255,0.6)',
    borderRadius:    16,
    padding:         16,
    shadowColor:     '#163B73',
    shadowOffset:    { width: 0, height: 8 },
    shadowOpacity:   0.12,
    shadowRadius:    32,
    elevation:       4,
  },
  heading: {
    color:        '#1A2A3A',
    fontSize:     14,
    fontWeight:   '700',
    lineHeight:   20,
    marginBottom: 8,
  },
  body: {
    color:      '#6B7FA3',
    fontSize:   14,
    fontWeight: '400',
    lineHeight: 23,
  },
});
