import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';
export default function ReportCardSkeleton() {
  return (
    <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}><Skeleton width={160} height={16} borderRadius={8} /><Skeleton width={50} height={20} borderRadius={10} /></View>
      <Skeleton width={120} height={13} borderRadius={7} style={{ marginBottom: 6 }} />
      <Skeleton width={220} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
      <Skeleton width={160} height={12} borderRadius={6} />
    </View>
  );
}
