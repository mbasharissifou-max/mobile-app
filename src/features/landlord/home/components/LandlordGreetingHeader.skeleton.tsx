import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';

export default function LandlordGreetingHeaderSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Skeleton width={120} height={14} borderRadius={7} style={{ marginBottom: 6 }} />
          <Skeleton width={220} height={28} borderRadius={14} style={{ marginBottom: 6 }} />
          <Skeleton width={180} height={16} borderRadius={8} />
        </View>
        <Skeleton width={48} height={48} borderRadius={18} style={{ marginLeft: 12 }} />
      </View>
    </View>
  );
}