import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from '@/shared/components/ui/Skeleton';

export default function ServiceListingCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={{ flex: 1 }}>
          <Skeleton width={180} height={18} borderRadius={8} style={{ marginBottom: 6 }} />
          <Skeleton width={90} height={14} borderRadius={6} />
        </View>
        <Skeleton width={60} height={22} borderRadius={11} />
      </View>

      <Skeleton width="100%" height={14} borderRadius={6} style={{ marginTop: 12, marginBottom: 4 }} />
      <Skeleton width="75%" height={14} borderRadius={6} />

      <View style={styles.priceRow}>
        <Skeleton width={80} height={22} borderRadius={8} />
      </View>

      <View style={styles.cardFooter}>
        <Skeleton width={120} height={14} borderRadius={6} />
        <Skeleton width={24} height={24} borderRadius={6} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  priceRow: {
    marginTop: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
});
