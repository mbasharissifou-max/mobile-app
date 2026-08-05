import React from "react";
import { View, Text } from "react-native";
import { RECENT_MESSAGES } from "../constants/dashboardData";

export const RecentMessages = () => (
  <View className="mb-6">
    <Text className="text-lg font-bold text-[#1E3A5F] mb-4">Recent Messages</Text>
    <View className="gap-3">
      {RECENT_MESSAGES.map((msg) => (
        <View key={msg.id} className="flex-row items-center gap-3 bg-white p-3 rounded-2xl" style={{ elevation: 2, shadowColor: 'rgba(0,0,0,0.03)', shadowRadius: 8 }}>
          <View className="w-10 h-10 rounded-full bg-[#275DAD]/10 items-center justify-center flex-shrink-0">
            <Text className="text-[#275DAD] text-xs font-bold">{msg.initials}</Text>
          </View>
          <View className="flex-1 min-w-0">
            <View className="flex-row justify-between items-center">
              <Text className="font-semibold text-[#1E3A5F] text-sm">{msg.sender}</Text>
              <Text className="text-gray-400 text-[10px] flex-shrink-0 ml-2">{msg.time}</Text>
            </View>
            <Text className="text-gray-500 text-xs mt-0.5" numberOfLines={1}>{msg.message}</Text>
          </View>
        </View>
      ))}
    </View>
  </View>
);