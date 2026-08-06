import React from "react";
import { ScrollView } from "react-native";
import BackgroundContainer from "@components/ui/BackgroundContainer";
import { GreetingHeader } from "@src/features/military/components/GreetingHeader";
import { CurrentMoveCard } from "@src/features/military/components/MovePlanCard";
import { QuickActions } from "@src/features/military/components/QuickActions";
import { FeaturedProperties } from "@src/features/military/components/FeaturedProperties";
import { MovingChecklist } from "@src/features/military/components/MovingChecklist";
import { RecentMessages } from "@src/features/military/components/RecentMessages";
import { UpcomingReminders } from "@src/features/military/components/UpcomingReminders";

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