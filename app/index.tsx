// app/index.tsx
import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { router } from "expo-router";
import BackgroundContainer from "@components/ui/BackgroundContainer";
import Logo from "@assets/illustrations/houseops_logo.svg";

export default function SplashScreen() {
  useEffect(() => {
    // Wait 2 seconds on the splash screen, then ALWAYS go to onboarding
    const timer = setTimeout(() => {
      router.replace("/auth/role-selection"); // <-- CHANGE THIS
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BackgroundContainer className="items-center justify-center">
      <View className="flex-1 items-center justify-center">
        <Logo width={150} height={150} />

        <Text className="text-sm font-bold text-blue-600 tracking-[0.3em] mt-2">
          VERIFIED MILITARY RELOCATION
        </Text>
        <Text className="text-xl text-gray-500 mt-4 px-10 text-center">
          Helping Military Families Move With Confidence
        </Text>
      </View>
    </BackgroundContainer>
  );
}