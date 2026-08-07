// app/index.tsx
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';

export default function SplashScreen() {
  useEffect(() => { const timer = setTimeout(() => { router.replace('/(auth)/login'); }, 2000); return () => clearTimeout(timer); }, []);
  return (
    <ScreenWrapper>
      <View className="flex-1 items-center justify-center">
        <View className="w-24 h-24 bg-primary rounded-3xl items-center justify-center mb-4"><Text className="text-white font-bold text-4xl">H</Text></View>
        <Text className="text-sm font-bold text-primary tracking-[0.3em] mt-2">VERIFIED MILITARY RELOCATION</Text>
      </View>
    </ScreenWrapper>
  );
}