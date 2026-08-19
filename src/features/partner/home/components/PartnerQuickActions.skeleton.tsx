// src/features/partner/home/components/PartnerQuickActions.skeleton.tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Skeleton } from '../../../../shared/components/ui/Skeleton';

export default function PartnerQuickActionsSkeleton() {
  return (
    <View style={styles.container}>
      <Skeleton style={styles.title} />

      <View style={styles.gridMargin}>
        <View style={styles.grid}>
          <View style={styles.row}>
            <Skeleton style={styles.card} />
            <Skeleton style={styles.card} />
            <Skeleton style={styles.card} />
          </View>
          <View style={styles.row}>
            <Skeleton style={styles.card} />
            <View style={styles.spacer} />
            <View style={styles.spacer} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 16, alignSelf: 'stretch' },
  title: { width: 101, height: 18, borderRadius: 4 },
  gridMargin: { paddingTop: 8 },
  grid: { gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  card: { flex: 1, height: 90.5, borderRadius: 16 },
  spacer: { flex: 1 },
});