import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function LandlordQuickActionsSkeleton() {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 40 - 24) / 4;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={{
              width: cardWidth,
              paddingVertical: 14,
              paddingHorizontal: 8,
              alignItems: 'center',
              backgroundColor: colors.surfaceWarm,
              borderWidth: 1.17,
              borderColor: 'rgba(255, 255, 255, 0.8)',
              borderRadius: 20,
            }}
          >
            <Skeleton width={44} height={44} borderRadius={14} />
            <Skeleton width={52} height={12} borderRadius={6} style={{ marginTop: 8 }} />
          </View>
        ))}
      </View>
    </View>
  );
}