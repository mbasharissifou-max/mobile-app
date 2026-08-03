import React from "react";
import { View, Text, Image } from "react-native";

import BackgroundContainer from "@components/ui/BackgroundContainer";
import { Button } from "@components/ui/Button";
import WelcomeIllustration from "@assets/illustrations/illustration_welcome.svg";
// Import your logo component/asset here:
import LogoIcon from "@assets/illustrations/houseops_logo.svg"; 

export default function WelcomeScreen() {
  return (
    <BackgroundContainer className="flex-1 px-8 mb-5">
      <View className="flex-1 items-center justify-center">
        {/* Illustration */}
        <WelcomeIllustration width={350} height={350} />

        {/* --- BRANDING HEADER ROW (Middle Section) --- */}
        <View className="flex-row items-center justify-center mb-6">
          {/* Logo SVG Icon */}
          <LogoIcon width={60} height={60} />
          
          {/* Brand Name Text */}
          <Text className="text-4xl font-extrabold text-[#163B73] ml-3 tracking-tight">
          House
          </Text>
          <Text className="text-4xl font-extrabold text-[#275DAD] tracking-tight">
            Ops
          </Text>
        </View>

        {/* Headline & Description */}
        <Text className="text-3xl font-bold text-[#111827] text-center">
          Welcome to HouseOps
        </Text>
        <Text className="text-base text-gray-500 mt-3 text-center px-2">
          A Trusted Relocation Companion Build For Military Families Across The United States.
        </Text>
      </View>

      <View className="w-full pb-12">
        <Button 
          title="Continue to Sign Up/Sign In" 
          onPress={() => {
            // TODO: Navigate to Role Selection Screen later
            // router.push("/role-selection");
          }} 
          className="w-full"
        />

        {/* Stats */}
        <View className="flex-row justify-between w-full mt-12 px-4">
          <View className="items-center">
            <Text className="text-2xl font-black text-[#163B73]">50K+</Text>
            <Text className="text-base text-gray-500 mt-1">Military Families</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-black text-[#163B73]">12K+</Text>
            <Text className="text-base text-gray-500 mt-1">Verified Homes</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-black text-[#163B73]">98%</Text>
            <Text className="text-base text-gray-500 mt-1">Satisfaction</Text>
          </View>
        </View>
      </View>
    </BackgroundContainer>
  );
}