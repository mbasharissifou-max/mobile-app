import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';
import { colors } from '../../../../shared/theme';
export default function ChatRowSkeleton() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg, gap: 12 }}>
      <Skeleton width={48} height={48} borderRadius={16} />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
          <Skeleton width={120} height={14} borderRadius={7} />
          <Skeleton width={30} height={12} borderRadius={6} />
        </View>
        <Skeleton width={200} height={12} borderRadius={6} />
      </View>
    </View>
  );
}
