// src/features/landlord/properties/components/LandlordPropertyCard.skeleton.tsx

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';

export default function LandlordPropertyCardSkeleton() {
  return (
    <View style={styles.card}>
      {/* Image placeholder */}
      <Skeleton width="100%" height={160} borderRadius={0} />

      {/* Body */}
      <View style={styles.body}>
        {/* Title + price */}
        <View style={styles.titleRow}>
          <Skeleton width={160} height={18} borderRadius={6} />
          <Skeleton width={70}  height={18} borderRadius={6} />
        </View>
        {/* Address */}
        <Skeleton
          width={200}
          height={13}
          borderRadius={6}
          style={{ marginTop: 8 }}
        />
        {/* Chips */}
        <View style={styles.chipRow}>
          <Skeleton width={62} height={24} borderRadius={16} />
          <Skeleton width={68} height={24} borderRadius={16} />
          <Skeleton width={78} height={24} borderRadius={16} />
        </View>
        {/* Action buttons */}
        <View style={styles.actionRow}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} width={48} height={44} borderRadius={20} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth:     1,
    borderColor:     'rgba(255,255,255,0.6)',
    borderRadius:    16,
    overflow:        'hidden',
    shadowColor:     '#163B73',
    shadowOffset:    { width: 0, height: 8 },
    shadowOpacity:   0.12,
    shadowRadius:    32,
    elevation:       6,
  },
  body: {
    padding: 16,
  },
  titleRow: {
    flexDirection:  'row',
    justifyContent: 'space-between',
  },
  chipRow: {
    flexDirection: 'row',
    gap:           12,
    marginTop:     12,
  },
  actionRow: {
    flexDirection: 'row',
    gap:           8,
    marginTop:     16,
    paddingTop:    12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(22,59,115,0.1)',
  },
});
