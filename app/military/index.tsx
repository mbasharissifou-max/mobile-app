import React from "react";
import { ScrollView } from "react-native";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import { GreetingHeader } from "@//features/military/today/components/GreetingHeader";
import { CurrentMoveCard } from "@//features/military/today/components/MovePlanCard";
import { QuickActions } from "@//features/military/today/components/QuickActions";
import { FeaturedProperties } from "@//features/military/today/components/FeaturedProperties";
import { MovingChecklist } from "@//features/military/today/components/MovingChecklist";
import { RecentMessages } from "@//features/military/today/components/RecentMessages";
import { UpcomingReminders } from "@//features/military/today/components/UpcomingReminders";

export default function MilitaryDashboard() {
  return (
     <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }} // Padding for floating tab bar
        keyboardShouldPersistTaps="handled"
      >
    <BackgroundContainer>
     
        <GreetingHeader />
        <CurrentMoveCard />
        <QuickActions />
        <FeaturedProperties />
        <MovingChecklist />
        <RecentMessages />
        <UpcomingReminders />

    </BackgroundContainer>
          </ScrollView>
  );
}