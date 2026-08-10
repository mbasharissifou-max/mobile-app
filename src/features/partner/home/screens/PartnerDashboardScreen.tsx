import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePartnerDashboard } from '../hooks/usePartnerDashboard';
import PartnerGreetingHeader from '../components/PartnerGreetingHeader';
import PartnerGreetingHeaderSkeleton from '../components/PartnerGreetingHeader.skeleton';
import PartnerStatGrid from '../components/PartnerStatGrid';
import PartnerStatGridSkeleton from '../components/PartnerStatGrid.skeleton';
import TodayScheduleCard from '../components/TodayScheduleCard';
import TodayScheduleCardSkeleton from '../components/TodayScheduleCard.skeleton';
import PartnerActivityFeed from '../components/PartnerActivityFeed';
import PartnerActivityFeedSkeleton from '../components/PartnerActivityFeed.skeleton';
import PartnerRecentMessages from '../components/PartnerRecentMessages';
import PartnerRecentMessagesSkeleton from '../components/PartnerRecentMessages.skeleton';

export default function PartnerDashboardScreen() {
  const { loading, quickStats, schedule, activityFeed, recentMessages } = usePartnerDashboard();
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
        {loading ? <PartnerGreetingHeaderSkeleton /> : <PartnerGreetingHeader />}
        {loading ? <PartnerStatGridSkeleton /> : <PartnerStatGrid quickStats={quickStats} />}
        {loading ? <TodayScheduleCardSkeleton /> : <TodayScheduleCard schedule={schedule} />}
        {loading ? <PartnerActivityFeedSkeleton /> : <PartnerActivityFeed items={activityFeed} />}
        {loading ? <PartnerRecentMessagesSkeleton /> : <PartnerRecentMessages messages={recentMessages} />}
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}