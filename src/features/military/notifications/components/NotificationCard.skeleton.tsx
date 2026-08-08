import React from 'react';
import { View } from 'react-native';
import { Skeleton, SkeletonCircle } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export const NotificationCardSkeleton = () => (
  <View style={{
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
    borderRadius: 20,
    backgroundColor: colors.surfaceWarm,
    borderLeftWidth: 3.52,
    borderLeftColor: colors.primary,
    marginBottom: 12,
  }}>
    <Skeleton width={44} height={44} borderRadius={16} />
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
        <Skeleton width="60%" height={14} borderRadius={4} />
        <Skeleton width={30} height={11} borderRadius={4} />
      </View>
      <Skeleton width="90%" height={12} borderRadius={4} />
    </View>
  </View>
);