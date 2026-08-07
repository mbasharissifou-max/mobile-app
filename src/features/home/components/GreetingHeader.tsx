import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
// 1. Import useRouter from expo-router
import { useRouter } from "expo-router";

export const GreetingHeader = () => {
  // 2. Initialize the router
  const router = useRouter();

  return (
    <View className="flex-row justify-between items-center pt-2 px-5 pb-4 w-full">
      
      {/* Left Text Container */}
      <View className="flex-1 mr-4">
        <Text className="text-[#0D1B2E] text-[26px] font-bold leading-[32px]">
          Good Morning, Bashar👋
        </Text>
        <Text className="text-[#6A7282] text-[13px] font-normal leading-[20px] mt-1">
          Ready for your next PCS move?
        </Text>
      </View>

      {/* Right Icons Container */}
      <View className="flex-row items-center gap-3">
        
        {/* Notification Bell */}
        {/* 3. Use router.push() to navigate to the file path */}
        <Pressable 
          className="w-11 h-11 rounded-2xl bg-white/80 border-[1.17px] border-white/90 items-center justify-center relative shadow-sm"
          onPress={() => router.push("../notifications/index")} // Ensure you have app/notifications.tsx
        >
          <Ionicons name="notifications-outline" size={22} color="#163B73" />
          
          {/* Red Dot */}
          <View className="absolute top-2 right-2 w-2 h-2 bg-[#FB2C36] rounded-full border border-white" />
        </Pressable>

        {/* Avatar */}
        <Pressable className="w-11 h-11 rounded-2xl border border-white shadow-md overflow-hidden bg-[#275DAD] items-center justify-center">
          <Text className="text-white font-bold text-sm">
            B
          </Text>
        </Pressable>

      </View>
    </View>
  );
};