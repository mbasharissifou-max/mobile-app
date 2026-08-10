import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

export default function LandlordRevenueCardSkeleton() {
  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <LinearGradient
        colors={[colors.primary, colors.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 24, padding: 20 }}
      >
        <Skeleton width={100} height={14} borderRadius={7} style={{ marginBottom: 6 }} />
        <Skeleton width={140} height={34} borderRadius={17} style={{ marginBottom: 8 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Skeleton width={60} height={24} borderRadius={12} style={{ marginRight: 8 }} />
          <Skeleton width={80} height={14} borderRadius={7} />
        </View>
      </LinearGradient>
    </View>
  );
}