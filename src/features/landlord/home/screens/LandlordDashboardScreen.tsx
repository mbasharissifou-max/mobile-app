import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';
import LandlordGreetingHeader from '../components/LandlordGreetingHeader';
import LandlordGreetingHeaderSkeleton from '../components/LandlordGreetingHeader.skeleton';
import LandlordStatsRow from '../components/LandlordStatsRow';
import LandlordStatsRowSkeleton from '../components/LandlordStatsRow.skeleton';
import LandlordRevenueCard from '../components/LandlordRevenueCard';
import LandlordRevenueCardSkeleton from '../components/LandlordRevenueCard.skeleton';
import LandlordQuickActions from '../components/LandlordQuickActions';
import LandlordQuickActionsSkeleton from '../components/LandlordQuickActions.skeleton';
import LandlordActivityFeed from '../components/LandlordActivityFeed';
import LandlordActivityFeedSkeleton from '../components/LandlordActivityFeed.skeleton';
import LandlordRecentMessages from '../components/LandlordRecentMessages';
import LandlordRecentMessagesSkeleton from '../components/LandlordRecentMessages.skeleton';

export default function LandlordDashboardScreen() {
  const { loading } = useLandlordDashboard();
  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        {loading ? <LandlordGreetingHeaderSkeleton /> : <LandlordGreetingHeader />}
        {loading ? <LandlordStatsRowSkeleton /> : <LandlordStatsRow />}
        {loading ? <LandlordRevenueCardSkeleton /> : <LandlordRevenueCard />}
        {loading ? <LandlordQuickActionsSkeleton /> : <LandlordQuickActions />}
        {loading ? <LandlordActivityFeedSkeleton /> : <LandlordActivityFeed />}
        {loading ? <LandlordRecentMessagesSkeleton /> : <LandlordRecentMessages />}
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}