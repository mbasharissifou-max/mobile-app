import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { colors } from '@/shared/theme/colors';

export function PropertyCardSkeleton() {
  return (
    <View style={styles.card}>
      {/* Image skeleton */}
      <Skeleton width="100%" height={220} style={styles.imageSkeleton} />

      {/* Content skeleton */}
      <View style={styles.content}>
        <Skeleton width="70%" height={18} borderRadius={6} />
        <Skeleton width="50%" height={14} borderRadius={6} />
        <Skeleton width="60%" height={14} borderRadius={6} />
        <Skeleton width="40%" height={24} borderRadius={10} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageSkeleton: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  content: {
    padding: 16,
    gap: 10,
  },
});