import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { MovePlanProvider } from "@src/context/MovePlanContext";
import { View } from "react-native";
export default function MilitaryLayout() {
  return (
    <MovePlanProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
            height: 65,
            backgroundColor: "white",
            borderRadius: 30,
            elevation: 10,
            shadowColor: "rgba(30, 58, 95, 0.15)",
            shadowOffset: { width: 0, height: 10 },
            shadowRadius: 20,
            borderTopWidth: 0,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) => (
              <View className={`px-6 py-2 rounded-2xl ${focused ? "bg-[#163B73]" : ""}`}>
                <Ionicons name="home" size={22} color={focused ? "white" : "#6B7C93"} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons name="search" size={22} color={focused ? "#163B73" : "#6B7C93"} />
            ),
          }}
        />
        <Tabs.Screen
          name="messages"
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons name="chatbubble-outline" size={22} color={focused ? "#163B73" : "#6B7C93"} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons name="person-outline" size={22} color={focused ? "#163B73" : "#6B7C93"} />
            ),
          }}
        />
      </Tabs>
    </MovePlanProvider>
  );
}