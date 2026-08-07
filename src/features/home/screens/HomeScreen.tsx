import React from 'react';
import { View } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';

// Import your components
import { GreetingHeader } from '../components/GreetingHeader';
import { MovePlanCard } from '../components/MovePlanCard';
import { QuickActions } from '../components/QuickActions';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { MovingChecklist } from '../components/MovingChecklist';
import { RecentMessages } from '../components/RecentMessages';
import { UpcomingReminders } from '../components/UpcomingReminders';

export default function HomeScreen() {
  return (
    // CRITICAL FIX: Use scrollable and contentPadding={0}
    // This makes the background image visible behind the status bar while scrolling,
    // and removes the double horizontal padding (components now handle their own 20px padding).
    <ScreenWrapper scrollable contentPadding={0}>
      <GreetingHeader />
      <MovePlanCard />
      <QuickActions />
      <FeaturedProperties />
      <MovingChecklist />
      <RecentMessages />
      <UpcomingReminders />
      
      {/* Bottom spacing so tab bar doesn't cover content */}
      <View className="h-24" />
    </ScreenWrapper>
  );
}