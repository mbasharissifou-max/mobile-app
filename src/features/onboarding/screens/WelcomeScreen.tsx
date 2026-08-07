import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { router } from 'expo-router';
import { ROUTES } from '../../../constants/routes';

export default function WelcomeScreen() {
  return (
    <ScreenWrapper padding={24}>
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl font-bold text-text-primary mb-4">Welcome to HouseOps!</Text>
        <Button title="Get Started" onPress={() => router.push(ROUTES.ONBOARDING.ROLE_SELECTION)} />
      </View>
    </ScreenWrapper>
  );
}