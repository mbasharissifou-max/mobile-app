import React from 'react';
import { View, ScrollView } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';

const PropertyCardSkeleton = () => (
  <View style={{
    width: 230,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 16,
  }}>
    {/* Image placeholder */}
    <Skeleton width="100%" height={140} borderRadius={0} />
    {/* Details */}
    <View style={{ padding: 16 }}>
      <Skeleton width="70%" height={14} borderRadius={6} style={{ marginBottom: 6 }} />
      <Skeleton width="50%" height={11} borderRadius={4} style={{ marginBottom: 12 }} />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Skeleton width={40} height={11} borderRadius={4} />
        <Skeleton width={40} height={11} borderRadius={4} />
        <Skeleton width={40} height={11} borderRadius={4} />
      </View>
      {/* Button */}
      <Skeleton width="100%" height={36} borderRadius={12} style={{ marginTop: 12 }} />
    </View>
  </View>
);

export const FeaturedPropertiesSkeleton = () => (
  <View style={{ marginTop: 20 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 }}>
      <Skeleton width={160} height={17} borderRadius={6} />
      <Skeleton width={40} height={13} borderRadius={4} />
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
      <PropertyCardSkeleton />
      <PropertyCardSkeleton />
      <PropertyCardSkeleton />
    </ScrollView>
  </View>
);