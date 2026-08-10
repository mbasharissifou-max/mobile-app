import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function EventCardSkeleton() {
  return (
    <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}>
      <Skeleton width={160} height={16} borderRadius={8} style={{ marginBottom: 6 }} />
      <Skeleton width={200} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
      <Skeleton width={140} height={12} borderRadius={6} />
    </View>
  );
}