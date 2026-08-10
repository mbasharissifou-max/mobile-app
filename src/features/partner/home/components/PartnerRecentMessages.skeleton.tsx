import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function PartnerRecentMessagesSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Skeleton width={140} height={18} borderRadius={9} />
        <Skeleton width={44} height={14} borderRadius={7} />
      </View>
      <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 14 }}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 }}>
            <Skeleton width={44} height={44} borderRadius={14} />
            <View style={{ flex: 1 }}>
              <Skeleton width={120} height={14} borderRadius={7} style={{ marginBottom: 4 }} />
              <Skeleton width={180} height={12} borderRadius={6} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}