import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useDashboard } from '../hooks/useDashboard';
import { GreetingHeader } from '../components/GreetingHeader';
import { GreetingHeaderSkeleton } from '../components/GreetingHeader.skeleton';
import { QuickActions } from '../components/QuickActions';
import { QuickActionsSkeleton } from '../components/QuickActions.skeleton';
import { MovePlanCard } from '../components/MovePlanCard';
import { MovePlanCardSkeleton } from '../components/MovePlanCard.skeleton';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { FeaturedPropertiesSkeleton } from '../components/FeaturedProperties.skeleton';
import { RecentMessages } from '../components/RecentMessages';
import { RecentMessagesSkeleton } from '../components/RecentMessages.skeleton';
import { UpcomingReminders } from '../components/UpcomingReminders';
import { UpcomingRemindersSkeleton } from '../components/UpcomingReminders.skeleton';
import {MovingChecklist} from '../components/MovingChecklist';
import {MovingChecklistSkeleton} from '../components/MovingChecklist.skeleton';

export default function HomeScreen() {
  const { loading } = useDashboard();
  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        style={{ flex: 1 }}
        contentContainerStyle={{ 
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        {loading ? <GreetingHeaderSkeleton /> : <GreetingHeader />}
        {loading ? <MovePlanCardSkeleton /> : <MovePlanCard />}
        {loading ? <QuickActionsSkeleton /> : <QuickActions />}
        {loading ? <FeaturedPropertiesSkeleton /> : <FeaturedProperties />}
        {loading ? <MovingChecklistSkeleton /> : <MovingChecklist />}
        {loading ? <RecentMessagesSkeleton /> : <RecentMessages />}
        {loading ? <UpcomingRemindersSkeleton /> : <UpcomingReminders />}
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}