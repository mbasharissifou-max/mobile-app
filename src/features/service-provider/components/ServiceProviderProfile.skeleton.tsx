import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton, SkeletonCircle } from '@/shared/components/ui/Skeleton';

export default function ServiceProviderProfileSkeleton() {
  return (
    <View style={styles.container}>
      {/* Header Skeleton */}
      <View style={{ marginBottom: 16 }}>
        <Skeleton width={160} height={22} borderRadius={8} style={{ marginBottom: 6 }} />
        <Skeleton width={220} height={14} borderRadius={6} />
      </View>

      {/* Profile Card Skeleton */}
      <View style={styles.card}>
        <View style={styles.avatarRow}>
          <SkeletonCircle size={52} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Skeleton width={150} height={18} borderRadius={8} style={{ marginBottom: 6 }} />
            <Skeleton width={80} height={12} borderRadius={6} style={{ marginBottom: 6 }} />
            <Skeleton width={120} height={14} borderRadius={6} />
          </View>
        </View>

        <View style={styles.divider} />

        <Skeleton width={140} height={14} borderRadius={6} style={{ marginVertical: 4 }} />
        <Skeleton width={180} height={14} borderRadius={6} style={{ marginVertical: 4 }} />
        <Skeleton width={160} height={14} borderRadius={6} style={{ marginVertical: 4 }} />
      </View>

      {/* Stripe Card Skeleton */}
      <View style={styles.card}>
        <Skeleton width={160} height={18} borderRadius={8} style={{ marginBottom: 6 }} />
        <Skeleton width="100%" height={14} borderRadius={6} style={{ marginBottom: 12 }} />
        <Skeleton width="100%" height={56} borderRadius={12} style={{ marginBottom: 10 }} />
        <Skeleton width="100%" height={56} borderRadius={12} />
      </View>

      {/* Menu Actions Skeleton */}
      <View style={styles.card}>
        <Skeleton width="100%" height={40} borderRadius={8} style={{ marginBottom: 8 }} />
        <Skeleton width="100%" height={40} borderRadius={8} style={{ marginBottom: 8 }} />
        <Skeleton width="100%" height={40} borderRadius={8} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
});
