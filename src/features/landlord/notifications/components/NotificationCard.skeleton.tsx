import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function NotificationCardSkeleton() {
  return (
    <View style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Skeleton width={36} height={36} borderRadius={12} />
      <View style={{ flex: 1 }}>
        <Skeleton width={120} height={14} borderRadius={7} style={{ marginBottom: 4 }} />
        <Skeleton width={200} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
        <Skeleton width={80} height={10} borderRadius={5} />
      </View>
    </View>
  );
}