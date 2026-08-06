import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { QUICK_ACTIONS } from "../constants/dashboardData";

export const QuickActions = () => {
  const { width } = useWindowDimensions();
  const scale = width / 393; // Base design width

  // 1. Math Engine (Calculates exact grid positions from CSS)
  const cardW = 109.66 * scale;
  const gap = 12 * scale;
  const iconBox = 43.99 * scale;
  const iconSize = 21.99 * scale;
  const gridHeight = 243.56 * scale; // Total height of the 2 rows + gap

  const getPosition = (index: number) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    return {
      left: col * (cardW + gap),
      top: row * (cardW + gap),
    };
  };

  return (
    <View className="w-full items-start pt-5 px-5">
      {/* Title */}
      <Text 
        className="text-[#0D1B2E] font-bold mb-3" 
        style={{ fontSize: 17 * scale, lineHeight: 26 * scale }}
      >
        Quick Actions
      </Text>

      {/* Grid Container */}
      <View className="relative w-full" style={{ height: gridHeight }}>
        {QUICK_ACTIONS.map((action, index) => {
          const pos = getPosition(index);
          return (
            <View
              key={action.id}
              // 2. Tailwind handles static flexbox & text alignment
              className="absolute items-center justify-center"
              // 3. Style handles exact math, glassmorphism, and absolute coords
              style={{
                width: cardW,
                height: cardW,
                left: pos.left,
                top: pos.top,
                borderRadius: 20 * scale,
                borderWidth: 1.17,
                borderColor: "rgba(255, 255, 255, 0.8)",
                backgroundColor: "rgba(255, 255, 255, 0.7)",
                boxShadow: "0px 8px 32px rgba(22, 59, 115, 0.08)",
                padding: 16 * scale,
                gap: 10 * scale,
              }}
            >
              {/* Gradient Icon Box */}
              <LinearGradient
                colors={action.gradient as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="items-center justify-center"
                style={{ width: iconBox, height: iconBox, borderRadius: 14 * scale }}
              >
                <View className="items-center justify-center" style={{ width: iconBox, height: iconBox }}>
                <Ionicons 
                  name={action.icon as React.ComponentProps<typeof Ionicons>["name"]}
                  size={iconSize} 
                  color={action.isYellow ? "#0D1B2E" : "#FFFFFF"} 
                />
                </View>
              </LinearGradient>

              {/* Label Text */}
              <Text 
                className="text-[#0D1B2E] font-semibold text-center"
                style={{ fontSize: 11 * scale, lineHeight: 14 * scale }}
              >
                {action.title}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};