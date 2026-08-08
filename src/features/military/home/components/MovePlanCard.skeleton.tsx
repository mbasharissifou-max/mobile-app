import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export const MovePlanCardSkeleton = () => (
  <View style={{ width: '100%', paddingHorizontal: '5%', paddingTop: '4%', alignItems: 'center' }}>
    <View style={{
      width: '100%',
      backgroundColor: colors.primary,
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.2)',
    }}>
      {/* Top row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 12 }}>
          <Skeleton width={44} height={44} borderRadius={16} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Skeleton width="50%" height={11} borderRadius={4} style={{ marginBottom: 4 }} />
            <Skeleton width="80%" height={17} borderRadius={6} />
          </View>
        </View>
        <Skeleton width={60} height={24} borderRadius={100} />
      </View>

      {/* Progress row */}
      <View style={{ marginTop: 20, width: '100%' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Skeleton width="40%" height={12} borderRadius={4} />
          <Skeleton width="35%" height={12} borderRadius={4} />
        </View>
        <Skeleton width="100%" height={8} borderRadius={100} />
      </View>
    </View>
  </View>
);