import React from 'react';
import { View } from 'react-native';
import { Skeleton, SkeletonCircle } from '../../../../shared/components/ui/Skeleton';

export const GreetingHeaderSkeleton = () => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, paddingHorizontal: 20, paddingBottom: 16, width: '100%' }}>
    {/* Greeting text area */}
    <View style={{ flex: 1, marginRight: 16 }}>
      <Skeleton width="60%" height={26} borderRadius={8} style={{ marginBottom: 6 }} />
      <Skeleton width="80%" height={13} borderRadius={6} />
    </View>

    {/* Notification bell + Avatar */}
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Skeleton width={44} height={44} borderRadius={18} />
      <SkeletonCircle size={44} />
    </View>
  </View>
);