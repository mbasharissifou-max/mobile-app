import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function LandlordPropertyCardSkeleton() {
  return (
    <View
      style={{
        backgroundColor: colors.surfaceWarm,
        borderWidth: 1.17,
        borderColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 24,
        padding: 16,
        marginBottom: 12,
        height: 140,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Skeleton width={80} height={80} borderRadius={16} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Skeleton width={160} height={16} borderRadius={8} style={{ marginBottom: 6 }} />
          <Skeleton width={120} height={12} borderRadius={6} style={{ marginBottom: 6 }} />
          <Skeleton width={80} height={20} borderRadius={10} style={{ marginBottom: 6 }} />
          <Skeleton width={60} height={12} borderRadius={6} />
        </View>
      </View>
    </View>
  );
}