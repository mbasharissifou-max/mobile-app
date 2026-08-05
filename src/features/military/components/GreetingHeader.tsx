import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useMovePlan } from "@src/context/MovePlanContext";

export const GreetingHeader = () => {
  const { userName } = useMovePlan();

  return (
    <View className="flex-row justify-between items-center mb-6">
      <View>
        <Text className="text-gray-500 text-sm font-medium">Good Morning</Text>
        <Text className="text-2xl font-bold text-[#1E3A5F]">{userName} 👋</Text>
      </View>
      <View className="flex-row gap-3">
        <Pressable className="w-10 h-10 rounded-full bg-white items-center justify-center" style={{ elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 }}>
          <Ionicons name="notifications-outline" size={20} color="#1E3A5F" />
        </Pressable>
        <View className="w-10 h-10 rounded-full bg-[#275DAD] items-center justify-center">
          <Text className="text-white font-bold text-sm">B</Text>
        </View>
      </View>
    </View>
  );
};