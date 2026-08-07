import React from 'react';
import { ScrollView, View } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { GreetingHeader } from '../components/GreetingHeader';
import { QuickActions } from '../components/QuickActions';

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <GreetingHeader />
        <QuickActions />
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}