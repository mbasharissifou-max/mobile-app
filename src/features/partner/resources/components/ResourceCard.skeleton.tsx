// src/features/partner/resources/components/ResourceCard.skeleton.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';

export default function ResourceCardSkeleton() {
  return (
    <View style={styles.card}>
      {/* Top row */}
      <View style={styles.topRow}>
        {/* Logo */}
        <Skeleton width={56} height={56} borderRadius={20} />

        {/* Content */}
        <View style={styles.content}>
          {/* Name + badge */}
          <View style={styles.nameRow}>
            <Skeleton width={140} height={14} borderRadius={7} />
            <Skeleton width={56} height={18} borderRadius={9} />
          </View>
          {/* Category pill */}
          <Skeleton width={64} height={19} borderRadius={9} style={{ marginBottom: 8 }} />
          {/* Contact rows */}
          <Skeleton width={100} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
          <Skeleton width={80} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
          <Skeleton width={110} height={12} borderRadius={6} />
        </View>
      </View>

      {/* Action bar */}
      <View style={styles.actionBar}>
        <Skeleton width={42} height={14} borderRadius={7} />
        <Skeleton width={36} height={14} borderRadius={7} />
        <Skeleton width={46} height={14} borderRadius={7} />
        <View style={{ flex: 1 }} />
        <Skeleton width={50} height={14} borderRadius={7} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
    marginBottom: 4,
  },
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(241, 245, 249, 0.6)',
  },
});