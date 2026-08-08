import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export const MovingChecklistSkeleton = () => (
  <View style={{ width: '100%', paddingTop: 20, alignItems: 'center', paddingHorizontal: 20 }}>
    <View style={{
      width: '100%',
      backgroundColor: colors.surfaceWarm,
      borderRadius: 28,
      padding: 20,
      borderWidth: 1.17,
      borderColor: 'rgba(255, 255, 255, 0.8)',
    }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <View>
          <Skeleton width={130} height={15} borderRadius={6} style={{ marginBottom: 4 }} />
          <Skeleton width={100} height={12} borderRadius={4} />
        </View>
        <Skeleton width={40} height={22} borderRadius={6} />
      </View>
      {/* Progress bar */}
      <Skeleton width="100%" height={10} borderRadius={100} style={{ marginTop: 12 }} />
      {/* Badges */}
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
        <Skeleton width={28} height={28} borderRadius={100} />
        <Skeleton width={28} height={28} borderRadius={100} />
        <Skeleton width={28} height={28} borderRadius={100} />
        <Skeleton width={28} height={28} borderRadius={100} />
        <Skeleton width={28} height={28} borderRadius={100} />
        <Skeleton width={28} height={28} borderRadius={100} />
      </View>
    </View>
  </View>
);