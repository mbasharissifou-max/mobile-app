import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function LandlordStatsRowSkeleton() {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 40 - 16) / 3;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{
              width: cardWidth,
              paddingVertical: 16,
              paddingHorizontal: 12,
              backgroundColor: colors.surfaceWarm,
              borderWidth: 1.17,
              borderColor: 'rgba(255, 255, 255, 0.8)',
              borderRadius: 20,
            }}
          >
            <Skeleton width={36} height={24} borderRadius={12} style={{ marginBottom: 4 }} />
            <Skeleton width={52} height={14} borderRadius={7} />
          </View>
        ))}
      </View>
    </View>
  );
}