import React from "react";
import { View, Text } from "react-native";
import { ScreenWrapper } from "../../../shared/components/layout/ScreenWrapper";
import { Button } from "../../../shared/components/ui/Button";
import WelcomeIllustration from "@assets/illustrations/illustration_welcome.svg";
import LogoIcon from "@assets/illustrations/houseops_logo.svg"; 
import { router } from "expo-router";

export default function WelcomeScreen() {
  return (
    <ScreenWrapper className="px-8" safeTop={false} safeBottom={false}>
      <View className="flex-1 items-center justify-center">
        <WelcomeIllustration width={400} height={300} />

        <View className="flex-row items-center justify-center mb-6 mt-4">
          <LogoIcon width={50} height={50} />
          <Text className="text-3xl font-extrabold text-[#163B73] ml-3 tracking-tight">
            House
          </Text>
          <Text className="text-3xl font-extrabold text-[#275DAD] tracking-tight">
            Ops
          </Text>
        </View>

        <Text className="text-3xl font-bold text-[#111827] text-center">
          Welcome to HouseOps
        </Text>
        <Text className="text-xl text-gray-500 mt-3 text-center px-2">
          A Trusted Relocation Companion Build For Military Families Across The United States.
        </Text>
      </View>

      <View className="w-full pb-12">
        <Button 
          title="Continue to Sign Up/Sign In" 
          onPress={() => {
            router.push("/(auth)/login"); 
          }} 
          className="w-full"
        />

        <View className="flex-row justify-between w-full mt-10 px-4">
          <View className="items-center">
            <Text className="text-xl font-black text-[#163B73]">50K+</Text>
            <Text className="text-xs text-gray-500 mt-1">Military Families</Text>
          </View>
          <View className="items-center">
            <Text className="text-xl font-black text-[#163B73]">12K+</Text>
            <Text className="text-xs text-gray-500 mt-1">Verified Homes</Text>
          </View>
          <View className="items-center">
            <Text className="text-xl font-black text-[#163B73]">98%</Text>
            <Text className="text-xs text-gray-500 mt-1">Satisfaction</Text>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
}