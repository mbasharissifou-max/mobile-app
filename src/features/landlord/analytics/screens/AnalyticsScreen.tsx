import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useAnalytics } from '../hooks/useAnalytics';
import AnalyticsStatCard from '../components/AnalyticsStatCard';
import SimpleBarChart from '../components/SimpleBarChart';
import OccupancyBar from '../components/OccupancyBar';
import TopPropertyRow from '../components/TopPropertyRow';

export default function AnalyticsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { monthlyData, stats, topProperties } = useAnalytics();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Analytics</Text>
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {stats.map((stat, i) => (
              <View key={i} style={{ width: '48%' }}>
                <AnalyticsStatCard stat={stat} />
              </View>
            ))}
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Monthly Views</Text>
          <SimpleBarChart data={monthlyData} metric="views" color={colors.primaryLight} />
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Inquiry Trend</Text>
          <SimpleBarChart data={monthlyData} metric="inquiries" color={colors.accent} />
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Occupancy</Text>
          <OccupancyBar occupied={2} total={3} />
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 8 }}>Top Properties</Text>
          {topProperties.map((prop) => <TopPropertyRow key={prop.id} property={prop} />)}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}