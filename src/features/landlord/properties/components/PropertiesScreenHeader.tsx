// src/features/landlord/properties/components/PropertiesScreenHeader.tsx
//
// Figma ScreenHeader spec:
//   Height: 92px (includes 48px safe-area top padding + 16px bottom)
//   padding: 48px 20px 16px
//   "My Properties" — Inter 18 700 #1A2A3A
//   Nothing on the right side

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PropertiesScreenHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
      <Text style={styles.title}>My Properties</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom:     16,
  },
  title: {
    color:      '#1A2A3A',
    fontSize:   18,
    fontWeight: '700',
    lineHeight: 28,
  },
});