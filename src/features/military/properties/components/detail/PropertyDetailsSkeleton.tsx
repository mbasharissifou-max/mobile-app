// src/features/military/properties/components/detail/PropertyDetailsSkeleton.tsx
import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { Skeleton, SkeletonCircle } from '@/shared/components/ui/Skeleton';

interface Props {
  onBack: () => void;
}

/** Placeholder that mirrors PropertyDetailsScreen while the request is in flight. */
export function PropertyDetailsSkeleton({ onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Image carousel placeholder (same 288px height as the real carousel) */}
      <View style={styles.hero}>
        <Skeleton width="100%" height={288} borderRadius={0} />
        <Pressable
          onPress={onBack}
          style={[styles.backBtn, { top: insets.top + 12 }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={18} color="#364153" />
        </Pressable>
      </View>

      <LinearGradient
        colors={['#FAFBFC', '#EEF4FF', '#F5F7FA']}
        locations={[0.0849, 0.5415, 0.9151]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={styles.body}
      >
        {/* Info card: name, location, price, badges */}
        <View style={styles.card}>
          <Skeleton width="65%" height={22} borderRadius={6} />
          <Skeleton width="50%" height={14} borderRadius={6} />
          <Skeleton width="38%" height={28} borderRadius={8} />
          <View style={styles.row}>
            <Skeleton width={78} height={24} borderRadius={12} />
            <Skeleton width={96} height={24} borderRadius={12} />
            <Skeleton width={70} height={24} borderRadius={12} />
          </View>
        </View>

        {/* Features */}
        <Skeleton width={130} height={12} borderRadius={4} style={styles.label} />
        <View style={styles.card}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={styles.featureRow}>
              <Skeleton width="38%" height={14} borderRadius={6} />
              <Skeleton width="22%" height={14} borderRadius={6} />
            </View>
          ))}
        </View>

        {/* Description */}
        <Skeleton width={100} height={12} borderRadius={4} style={styles.label} />
        <View style={styles.card}>
          <Skeleton width="100%" height={13} borderRadius={6} />
          <Skeleton width="92%" height={13} borderRadius={6} />
          <Skeleton width="70%" height={13} borderRadius={6} />
        </View>

        {/* Landlord */}
        <Skeleton width={80} height={12} borderRadius={4} style={styles.label} />
        <View style={[styles.card, styles.row]}>
          <SkeletonCircle size={48} />
          <View style={styles.landlordText}>
            <Skeleton width="55%" height={15} borderRadius={6} />
            <Skeleton width="35%" height={12} borderRadius={6} />
          </View>
        </View>
      </LinearGradient>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 288 },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: { flex: 1, paddingTop: 16, paddingHorizontal: 20 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    marginTop: 12,
  },
  label: { marginTop: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  landlordText: { flex: 1, gap: 8 },
});
