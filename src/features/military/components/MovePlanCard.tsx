import React from "react";
import { View, Text, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useMovePlan } from "@src/context/MovePlanContext";

export const MovePlanCard = () => {
  const { from, to, moveDate } = useMovePlan();

  return (
    <LinearGradient 
      colors={["#163B73", "#275DAD"]} 
      start={{ x: 0, y: 0 }} 
      end={{ x: 1, y: 1 }} 
      className="rounded-3xl p-5 mb-6"
    >
      <Text className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">Current Plan</Text>
      
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1">
          <Text className="text-white/80 text-xs mb-1">From</Text>
          <Text className="text-white text-lg font-bold">{from}</Text>
        </View>
        <View className="mx-4 bg-white/20 p-2 rounded-full">
          <Ionicons name="arrow-forward" size={16} color="white" />
        </View>
        <View className="flex-1 items-end">
          <Text className="text-white/80 text-xs mb-1">To</Text>
          <Text className="text-white text-lg font-bold">{to}</Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center border-t border-white/20 pt-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="calendar-outline" size={16} color="#F4C542" />
          <Text className="text-white font-semibold text-sm">Moving Date: {moveDate}</Text>
        </View>
        <Pressable className="bg-white/20 px-4 py-1.5 rounded-full">
          <Text className="text-white text-xs font-bold">View Details</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};