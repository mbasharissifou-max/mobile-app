import React from 'react';
import { View } from 'react-native';
import { Skeleton, SkeletonCircle } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

const MessageCardSkeleton = () => (
  <View style={{
    width: '100%',
    backgroundColor: colors.surfaceCool,
    borderRadius: 28,
    padding: 16,
    minHeight: 82,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Skeleton width={48} height={48} borderRadius={16} />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
          <Skeleton width="40%" height={14} borderRadius={4} />
          <Skeleton width={30} height={11} borderRadius={4} />
        </View>
        <Skeleton width="80%" height={13} borderRadius={4} />
      </View>
      <Skeleton width={20} height={20} borderRadius={100} />
    </View>
  </View>
);

export const RecentMessagesSkeleton = () => (
  <View style={{ width: '100%', paddingTop: 20, paddingHorizontal: 20 }}>
    <Skeleton width={140} height={17} borderRadius={6} style={{ marginBottom: 12 }} />
    <View style={{ gap: 12 }}>
      <MessageCardSkeleton />
      <MessageCardSkeleton />
    </View>
  </View>
);