import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { QUICK_ACTIONS } from "../constants/dashboardData";

export const QuickActions = () => (
  <View className="mb-6">
    <Text className="text-lg font-bold text-[#1E3A5F] mb-4">Quick Actions</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
      {QUICK_ACTIONS.map((action) => (
        <Pressable key={action.id} className="items-center w-[70px]">
          <View className="w-14 h-14 rounded-2xl items-center justify-center mb-2" style={{ backgroundColor: `${action.color}15` }}>
            <Ionicons name={action.icon} size={24} color={action.color} />
          </View>
          <Text className="text-[11px] text-gray-600 text-center font-medium leading-tight">{action.title}</Text>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);