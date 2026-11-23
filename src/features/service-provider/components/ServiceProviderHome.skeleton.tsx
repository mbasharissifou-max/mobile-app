import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton, SkeletonCircle } from '@/shared/components/ui/Skeleton';
import { LinearGradient } from 'expo-linear-gradient';

export default function ServiceProviderHomeSkeleton() {
  return (
    <View style={styles.container}>
      {/* Header Skeleton */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <SkeletonCircle size={44} />
          <View style={{ marginLeft: 12 }}>
            <Skeleton width={90} height={13} borderRadius={6} style={{ marginBottom: 6 }} />
            <Skeleton width={150} height={18} borderRadius={8} />
          </View>
        </View>
        <View style={styles.headerRight}>
          <Skeleton width={70} height={24} borderRadius={12} style={{ marginRight: 8 }} />
          <SkeletonCircle size={38} />
        </View>
      </View>

      {/* Hero Card Skeleton */}
      <View style={styles.section}>
        <LinearGradient
          colors={['#163B73', '#2563EB']}
          style={styles.heroCard}
        >
          <View style={styles.heroTop}>
            <View>
              <Skeleton width={100} height={12} borderRadius={6} style={{ marginBottom: 8 }} />
              <Skeleton width={160} height={32} borderRadius={10} />
            </View>
            <Skeleton width={85} height={22} borderRadius={11} />
          </View>

          <View style={styles.heroDivider} />

          <View style={styles.heroStatsRow}>
            <View>
              <Skeleton width={40} height={18} borderRadius={6} style={{ marginBottom: 4 }} />
              <Skeleton width={70} height={11} borderRadius={5} />
            </View>
            <View>
              <Skeleton width={40} height={18} borderRadius={6} style={{ marginBottom: 4 }} />
              <Skeleton width={70} height={11} borderRadius={5} />
            </View>
            <View>
              <Skeleton width={40} height={18} borderRadius={6} style={{ marginBottom: 4 }} />
              <Skeleton width={50} height={11} borderRadius={5} />
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Action Button Skeleton */}
      <View style={styles.section}>
        <Skeleton width="100%" height={48} borderRadius={16} />
      </View>

      {/* Grid Skeleton */}
      <View style={styles.section}>
        <View style={styles.gridRow}>
          <View style={styles.gridCard}>
            <Skeleton width={34} height={34} borderRadius={10} style={{ marginBottom: 8 }} />
            <Skeleton width={40} height={22} borderRadius={6} style={{ marginBottom: 4 }} />
            <Skeleton width={70} height={13} borderRadius={6} />
          </View>
          <View style={styles.gridCard}>
            <Skeleton width={34} height={34} borderRadius={10} style={{ marginBottom: 8 }} />
            <Skeleton width={40} height={22} borderRadius={6} style={{ marginBottom: 4 }} />
            <Skeleton width={90} height={13} borderRadius={6} />
          </View>
        </View>

        <View style={[styles.gridRow, { marginTop: 12 }]}>
          <View style={styles.gridCard}>
            <Skeleton width={34} height={34} borderRadius={10} style={{ marginBottom: 8 }} />
            <Skeleton width={40} height={22} borderRadius={6} style={{ marginBottom: 4 }} />
            <Skeleton width={80} height={13} borderRadius={6} />
          </View>
          <View style={styles.gridCard}>
            <Skeleton width={34} height={34} borderRadius={10} style={{ marginBottom: 8 }} />
            <Skeleton width={40} height={22} borderRadius={6} style={{ marginBottom: 4 }} />
            <Skeleton width={75} height={13} borderRadius={6} />
          </View>
        </View>
      </View>

      {/* Recent Items Skeleton */}
      <View style={styles.section}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <Skeleton width={160} height={18} borderRadius={8} />
          <Skeleton width={60} height={14} borderRadius={6} />
        </View>
        <Skeleton width="100%" height={90} borderRadius={16} style={{ marginBottom: 10 }} />
        <Skeleton width="100%" height={90} borderRadius={16} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  heroCard: {
    borderRadius: 20,
    padding: 20,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 16,
  },
  heroStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
});
