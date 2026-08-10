import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function PartnerActivityFeedSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <Skeleton width={120} height={18} borderRadius={9} style={{ marginBottom: 12 }} />
      <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 }}>
            <Skeleton width={8} height={8} borderRadius={4} />
            <Skeleton width={200} height={14} borderRadius={7} style={{ flex: 1 }} />
            <Skeleton width={50} height={10} borderRadius={5} />
          </View>
        ))}
      </View>
    </View>
  );
}