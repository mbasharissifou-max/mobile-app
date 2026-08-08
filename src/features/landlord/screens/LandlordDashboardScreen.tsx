import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';
import { StatsRow } from '../components/StatsRow';
import { RevenueCard } from '../components/RevenueCard';
import { QuickActionRow } from '../components/QuickActionRow';
import { ActivityItem } from '../components/ActivityItem';
import { colors } from '@/shared/theme/colors';

export default function LandlordDashboardScreen() {
  const router = useRouter();
  const { stats, activities, userName, companyName, greeting } = useLandlordDashboard();

  return (
    <ScreenWrapper paddingHorizontal={20} safeTop>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Greeting Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.companyName}>{companyName}</Text>
            <Text style={styles.greeting}>
              {greeting}, {userName} 👋
            </Text>
            <Text style={styles.subtitle}>
              Manage your properties efficiently.
            </Text>
          </View>
          <Pressable style={styles.bellButton} onPress={() => {}}>
            <Ionicons name="notifications-outline" size={22} color={colors.primary} />
          </Pressable>
        </View>

        {/* Stats */}
        <StatsRow stats={stats} />

        {/* Revenue */}
        <View style={styles.revenueContainer}>
          <RevenueCard revenue={stats.monthlyRevenue} change={stats.revenueChange} />
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
        <QuickActionRow
          onAddProperty={() => router.push('/(landlord)/add-property' as any)}
          onAnalytics={() => router.push('/(landlord)/analytics' as any)}
          onInquiries={() => router.push('/(landlord)/inquiries' as any)}
          onMessages={() => router.push('/(landlord)/messages' as any)}
        />

        {/* Recent Activity */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
        </View>
        <View style={styles.activityCard}>
          {activities.map((item) => (
            <ActivityItem key={item.id} item={item} />
          ))}
        </View>

        {/* Spacer for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
    gap: 4,
  },
  companyName: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  greeting: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  revenueContainer: {
    marginTop: 16,
  },
  sectionTitleContainer: {
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  activityCard: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
  },
});