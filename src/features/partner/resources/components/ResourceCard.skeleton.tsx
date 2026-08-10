import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function ResourceCardSkeleton() {
  return (
    <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}>
      <Skeleton width={160} height={16} borderRadius={8} style={{ marginBottom: 4 }} />
      <Skeleton width={80} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
      <Skeleton width={220} height={12} borderRadius={6} />
    </View>
  );
}