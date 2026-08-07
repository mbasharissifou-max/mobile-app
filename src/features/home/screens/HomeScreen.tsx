import React from 'react';
import { ScrollView, View } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';

// Import your exact components from the feature folder
import { GreetingHeader } from '../components/GreetingHeader';
import { MovePlanCard } from '../components/MovePlanCard';
import { QuickActions } from '../components/QuickActions';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { MovingChecklist } from '../components/MovingChecklist';
import { RecentMessages } from '../components/RecentMessages';
import { UpcomingReminders } from '../components/UpcomingReminders';

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <GreetingHeader />
        <MovePlanCard />
        <QuickActions />
        <FeaturedProperties />
        <MovingChecklist />
        <RecentMessages />
        <UpcomingReminders />
        
        {/* Bottom spacing */}
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}