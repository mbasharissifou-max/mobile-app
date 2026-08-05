import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FEATURED_PROPERTIES } from "../constants/dashboardData";

export const FeaturedProperties = () => (
  <View className="mb-6">
    <View className="flex-row justify-between items-center mb-4">
      <Text className="text-lg font-bold text-[#1E3A5F]">Featured Properties</Text>
      <Pressable><Text className="text-[#275DAD] text-sm font-semibold">See All</Text></Pressable>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
      {FEATURED_PROPERTIES.map((prop) => (
        <Pressable key={prop.id} className="bg-white rounded-2xl overflow-hidden w-[220px]" style={{ elevation: 3, shadowColor: "rgba(30, 58, 95, 0.08)", shadowOffset: { width: 0, height: 4 }, shadowRadius: 12 }}>
          {/* Placeholder for property image */}
          <View className="h-28 bg-[#E2E8F0] relative justify-end p-2">
            <Pressable className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 items-center justify-center">
              <Ionicons name="heart-outline" size={18} color="#EF4444" />
            </Pressable>
          </View>
          <View className="p-3">
            <Text className="font-bold text-[#1E3A5F] text-sm">{prop.name}</Text>
            <Text className="text-xs text-gray-500 mb-2">{prop.location}</Text>
            <View className="flex-row justify-between items-center">
              <Text className="text-[#275DAD] font-bold">{prop.price}<Text className="text-[10px] text-gray-400 font-normal">/mo</Text></Text>
              <View className="flex-row gap-1">
                <Text className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-md font-medium">{prop.beds} Bed</Text>
                <Text className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-md font-medium">{prop.baths} Bath</Text>
              </View>
            </View>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);