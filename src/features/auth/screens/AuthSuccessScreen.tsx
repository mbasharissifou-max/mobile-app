import React from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { ROUTES } from '../../../constants/routes';

export default function AuthSuccessScreen() {
  return (
    <ScreenWrapper padding={24}>
      <View className="flex-1 justify-center items-center">
        <View className="w-24 h-24 bg-success/10 rounded-full items-center justify-center mb-6">
          <Text className="text-4xl">✓</Text>
        </View>
        <Text className="text-2xl font-bold text-text-primary mb-2">Success!</Text>
        <Text className="text-base text-text-secondary text-center mb-8">Your password has been reset successfully. You can now log in with your new password.</Text>
        <Button title="Back to Login" onPress={() => router.replace(ROUTES.AUTH.LOGIN)} />
      </View>
    </ScreenWrapper>
  );
}