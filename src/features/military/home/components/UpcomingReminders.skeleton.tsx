import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

const ReminderItemSkeleton = () => (
  <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 16 }}>
    <Skeleton width={12} height={12} borderRadius={100} />
    <Skeleton width="50%" height={14} borderRadius={4} />
    <Skeleton width={50} height={12} borderRadius={4} />
    <Skeleton width={16} height={16} borderRadius={4} />
  </View>
);

export const UpcomingRemindersSkeleton = () => (
  <View style={{ width: '100%', paddingTop: 20, paddingHorizontal: 20, alignItems: 'center' }}>
    <Skeleton width={160} height={17} borderRadius={6} style={{ marginBottom: 12, alignSelf: 'flex-start' }} />
    <View style={{
      width: '100%',
      backgroundColor: colors.surfaceCool,
      borderRadius: 28,
      padding: 16,
      borderWidth: 1.17,
      borderColor: 'rgba(255, 255, 255, 0.8)',
    }}>
      <ReminderItemSkeleton />
      <View style={{ height: 1, backgroundColor: colors.mutedBg }} />
      <ReminderItemSkeleton />
      <View style={{ height: 1, backgroundColor: colors.mutedBg }} />
      <ReminderItemSkeleton />
    </View>
  </View>
);