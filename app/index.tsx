// app/index.tsx
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';
import Logo from "@assets/illustrations/houseops_logo.svg";

export default function SplashScreen() {
  useEffect(() => { 
    // 3000 = 3 seconds
    const timer = setTimeout(() => { 
      // GO TO ONBOARDING INSTEAD OF LOGIN
      router.replace('/(auth)/login'); 
    }, 3000); 
    
    return () => clearTimeout(timer); 
  }, []);
  
  return (
    <ScreenWrapper>
      <View className="flex-1 items-center justify-center">
        <Logo width={150} height={150} />
        <Text className="text-sm font-bold text-blue-600 tracking-[0.3em] mt-2">
          VERIFIED MILITARY RELOCATION
        </Text>
        <Text className="text-xl text-gray-500 mt-4 px-10 text-center">
          Helping Military Families Move With Confidence
        </Text>
      </View>
    </ScreenWrapper>
  );
}