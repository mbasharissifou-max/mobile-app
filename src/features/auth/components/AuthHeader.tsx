import React from "react";
import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  icon?: React.ReactNode;
  centered?: boolean;
  className?: string;
}

export const AuthHeader = ({
  title,
  subtitle,
  showBack = true,
  icon,
  centered = true,
  className = "",
}: AuthHeaderProps) => {
  return (
    <View className={`mb-8 ${className}`}>
      {/* Styled Back Button Container */}
      {showBack && (
        <Pressable
          onPress={() => router.back()}
          className="mb-6 w-11 h-11 bg-white rounded-[14px] border border-gray-100 items-center justify-center active:opacity-70 self-start"
          style={{
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.06,
            shadowRadius: 10,
            elevation: 3, // Android shadow fallback
          }}
        >
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </Pressable>
      )}

      {/* Header Icon */}
      {icon && (
        <View className={`mb-6 ${centered ? "items-center" : ""}`}>
          {icon}
        </View>
      )}

      {/* Title */}
      <Text
        className={`text-3xl font-bold text-[#000000] ${
          centered ? "text-center" : ""
        }`}
      >
        {title}
      </Text>

      {/* Subtitle */}
      {subtitle && (
        <Text
          className={`text-base text-gray-500 mt-2 ${
            centered ? "text-center" : ""
          }`}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );
};