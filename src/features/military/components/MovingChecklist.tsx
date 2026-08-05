import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const MovingChecklist = () => {
  const completed = 8;
  const total = 14;
  const progressPercentage = (completed / total) * 100;

  return (
    <View className="bg-white rounded-2xl p-4 mb-6" style={{ elevation: 3, shadowColor: "rgba(30, 58, 95, 0.08)", shadowOffset: { width: 0, height: 4 }, shadowRadius: 12 }}>
      <View className="flex-row justify-between items-center mb-3">
        <View className="flex-row items-center gap-2">
          <Ionicons name="clipboard-outline" size={20} color="#8B5CF6" />
          <Text className="font-bold text-[#1E3A5F]">Moving Checklist</Text>
        </View>
        <Text className="text-sm text-gray-500 font-semibold">{completed}/{total}</Text>
      </View>
      
      <View className="h-2 bg-gray-100 rounded-full mb-3 overflow-hidden">
        <View className="h-full bg-[#8B5CF6] rounded-full" style={{ width: `${progressPercentage}%` }} />
      </View>
      
      <Pressable className="bg-[#8B5CF6]/10 self-start px-4 py-1.5 rounded-full">
        <Text className="text-[#8B5CF6] text-xs font-bold">Continue</Text>
      </Pressable>
    </View>
  );
};