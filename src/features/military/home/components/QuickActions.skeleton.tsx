import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

const ActionButtonSkeleton = () => (
  <View style={{
    width: '31%',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  }}>
    {/* Icon circle */}
    <Skeleton width={44} height={44} borderRadius={14} />
    {/* Text */}
    <Skeleton width="70%" height={11} borderRadius={4} />
  </View>
);

export const QuickActionsSkeleton = () => (
  <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
    <Skeleton width={120} height={17} borderRadius={6} style={{ marginBottom: 12 }} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
      <ActionButtonSkeleton />
      <ActionButtonSkeleton />
      <ActionButtonSkeleton />
      <ActionButtonSkeleton />
      <ActionButtonSkeleton />
      <ActionButtonSkeleton />
    </View>
  </View>
);