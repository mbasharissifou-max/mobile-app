// src/features/landlord/properties/components/PropertyDetailStats.tsx
//
// Figma: three GlassCards side by side, each 112.33×62px, padding 12px
//   Value: Inter 14 700 #1A2A3A  centered
//   Label: Inter 12 400 #6B7FA3  centered

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatItem {
  value: string;
  label: string;
}

interface Props {
  beds:  number;
  baths: number;
  sqft:  number;
}

export default function PropertyDetailStats({ beds, baths, sqft }: Props) {
  const stats: StatItem[] = [
    { value: String(beds),                  label: 'Bedrooms'  },
    { value: String(baths),                 label: 'Bathrooms' },
    { value: sqft.toLocaleString(),         label: 'sqft'      },
  ];

  return (
    <View style={styles.row}>
      {stats.map((stat) => (
        <View key={stat.label} style={styles.card}>
          <Text style={styles.value}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap:           8,
  },
  card: {
    flex:            1,
    backgroundColor: '#FFFFFF',
    borderWidth:     1,
    borderColor:     'rgba(255,255,255,0.6)',
    borderRadius:    16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems:      'center',
    shadowColor:     '#163B73',
    shadowOffset:    { width: 0, height: 8 },
    shadowOpacity:   0.12,
    shadowRadius:    32,
    elevation:       4,
  },
  value: {
    color:      '#1A2A3A',
    fontSize:   14,
    fontWeight: '700',
    lineHeight: 20,
    textAlign:  'center',
  },
  label: {
    color:      '#6B7FA3',
    fontSize:   12,
    fontWeight: '400',
    lineHeight: 16,
    textAlign:  'center',
    marginTop:  2,
  },
});
