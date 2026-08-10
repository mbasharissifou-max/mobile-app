import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';

export default function PartnerGreetingHeaderSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Skeleton width={200} height={28} borderRadius={14} style={{ marginBottom: 6 }} />
          <Skeleton width={160} height={16} borderRadius={8} style={{ marginBottom: 4 }} />
          <Skeleton width={260} height={14} borderRadius={7} />
        </View>
        <Skeleton width={48} height={48} borderRadius={18} style={{ marginLeft: 12 }} />
      </View>
    </View>
  );
}