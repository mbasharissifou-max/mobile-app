import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { UPCOMING_REMINDERS } from "../constants/dashboardData";

export const UpcomingReminders = () => (
  <View className="mb-6">
    <Text className="text-lg font-bold text-[#1E3A5F] mb-4">Upcoming Reminders</Text>
    <View className="gap-3">
      {UPCOMING_REMINDERS.map((rem) => (
        <View key={rem.id} className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-xl bg-[#F4B400]/10 items-center justify-center flex-shrink-0">
            <Ionicons name={rem.icon} size={18} color="#F4B400" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-[#1E3A5F] text-sm">{rem.title}</Text>
            <Text className="text-gray-500 text-xs">{rem.subtitle}</Text>
          </View>
          <Text className="text-xs text-gray-500 font-semibold bg-gray-50 px-2.5 py-1 rounded-lg">{rem.date}</Text>
        </View>
      ))}
    </View>
  </View>
);