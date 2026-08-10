import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';
export default function JobCardSkeleton() {
  return (
    <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}>
      <Skeleton width={180} height={16} borderRadius={8} style={{ marginBottom: 6 }} />
      <Skeleton width={140} height={13} borderRadius={7} style={{ marginBottom: 4 }} />
      <Skeleton width={120} height={13} borderRadius={7} style={{ marginBottom: 6 }} />
      <View style={{ flexDirection: 'row', gap: 8 }}><Skeleton width={70} height={22} borderRadius={10} /><Skeleton width={80} height={22} borderRadius={10} /></View>
    </View>
  );
}
