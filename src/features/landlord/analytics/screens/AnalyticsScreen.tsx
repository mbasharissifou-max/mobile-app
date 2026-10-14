// src/features/landlord/analytics/screens/AnalyticsScreen.tsx
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAnalytics } from '../hooks/useAnalytics';
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import AnalyticsStatCard  from '../components/AnalyticsStatCard';
import AreaRevenueChart   from '../components/AreaRevenueChart';
import InquiryBarChart    from '../components/InquiryBarChart';
import OccupancyDonut     from '../components/OccupancyDonut';
import TopPropertyRow     from '../components/TopPropertyRow';

export default function AnalyticsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { monthlyData, stats, topProperties, occupancy, loading, error, refetch } = useAnalytics();
  const { refreshControl } = usePullToRefresh(refetch);

  return (
    // Figma bg: linear-gradient(160deg, #FAFBFC 8.49%, #F0F6FF 50%, #F5F8FC 91.51%)
    <LinearGradient
      colors={['#FAFBFC', '#F0F6FF', '#F5F8FC']}
      locations={[0.085, 0.5, 0.915]}
      start={{ x: 0.16, y: 0 }}
      end={{ x: 0.84, y: 1 }}
      style={styles.root}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 112 },
        ]}
      >
        {/* ── Header ─────────────────────────────────────────── */}
        {/* Figma: padding 48px 20px 16px (48 = status bar + 16, we use insets) */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>

          <Text style={styles.headerTitle}>Analytics</Text>
        </View>

        {/* ── Content (20px horizontal padding from Figma) ──── */}
        {loading ? (
          <View style={{ paddingVertical: 80, alignItems: 'center' }}>
            <ActivityIndicator color="#163B73" />
          </View>
        ) : error ? (
          <View style={{ paddingVertical: 80, alignItems: 'center', paddingHorizontal: 32 }}>
            <Text style={{ color: '#6B7FA3', textAlign: 'center' }}>{error}. Pull down to try again.</Text>
          </View>
        ) : (
        <View style={styles.content}>

          {/* ── 2×2 Stat Cards ─────────────────────────────── */}
          <View style={styles.statsGrid}>
            <View style={styles.statsRow}>
              {stats.slice(0, 2).map((stat, i) => (
                <AnalyticsStatCard key={i} stat={stat} />
              ))}
            </View>
            <View style={[styles.statsRow, styles.statsRowGap]}>
              {stats.slice(2, 4).map((stat, i) => (
                <AnalyticsStatCard key={i} stat={stat} />
              ))}
            </View>
          </View>

          {/* ── Area Chart: Monthly Views & Revenue ─────────── */}
          <View style={styles.sectionGap}>
            <AreaRevenueChart data={monthlyData} />
          </View>

          {/* ── Bottom Row: Inquiry Trend + Occupancy ───────── */}
          <View style={[styles.sectionGap, styles.bottomRow]}>
            <InquiryBarChart data={monthlyData} />
            <OccupancyDonut occupancy={occupancy} />
          </View>

          {/* ── Top Performing Properties ────────────────────── */}
          <View style={styles.sectionGap}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Top Performing Properties</Text>
              <View style={styles.propertiesList}>
                {topProperties.length === 0 ? (
                  <Text style={{ color: '#6B7FA3', fontSize: 12 }}>
                    No listings yet. Add a property to see how it performs.
                  </Text>
                ) : null}
                {topProperties.map((prop, i) => (
                  <TopPropertyRow
                    key={prop.id}
                    property={prop}
                    isLast={i === topProperties.length - 1}
                  />
                ))}
              </View>
            </View>
          </View>

        </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
  },

  // ── Header ──────────────────────────────────────────────────────
  // Figma: padding 48px 20px 16px — top is handled via insets in contentContainerStyle
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    borderWidth: 1.17,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2A3A',
    lineHeight: 28,
  },

  // ── Content ─────────────────────────────────────────────────────
  content: {
    paddingHorizontal: 20,
  },

  // ── 2×2 stat grid ───────────────────────────────────────────────
  statsGrid: {},
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statsRowGap: {
    marginTop: 12,
  },

  // ── Section spacing (20px between sections, from Figma :margin containers) ──
  sectionGap: {
    marginTop: 20,
  },

  // ── Bottom row (Inquiry + Occupancy side-by-side) ───────────────
  // Figma: inquiry card 207px, gap 12px, occupancy card 134px
  bottomRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },

  // ── Top properties card ──────────────────────────────────────────
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2A3A',
    lineHeight: 20,
    marginBottom: 12,
  },
  propertiesList: {
    gap: 0,
  },
});