import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function PartnerStatGridSkeleton() {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 40 - 8) / 2;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={{ width: cardWidth, paddingVertical: 16, paddingHorizontal: 14, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Skeleton width={50} height={24} borderRadius={12} />
              <Skeleton width={22} height={22} borderRadius={11} />
            </View>
            <Skeleton width={80} height={14} borderRadius={7} />
          </View>
        ))}
      </View>
    </View>
  );
}