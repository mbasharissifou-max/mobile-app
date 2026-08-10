import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function TodayScheduleCardSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <Skeleton width={120} height={18} borderRadius={9} style={{ marginBottom: 12 }} />
      <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16 }}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 }}>
            <Skeleton width={80} height={14} borderRadius={7} />
            <Skeleton width={1} height={24} borderRadius={0} />
            <Skeleton width={180} height={14} borderRadius={7} style={{ flex: 1 }} />
          </View>
        ))}
      </View>
    </View>
  );
}