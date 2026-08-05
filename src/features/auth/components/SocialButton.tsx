import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SocialButtonProps {
  title: string;
  iconName: "logo-google" | "logo-apple";
  onPress: () => void;
  className?: string;
}

export const SocialButton = ({
  title,
  iconName,
  onPress,
  className = "",
}: SocialButtonProps) => {
  const isGoogle = iconName === "logo-google";

  return (
    <Pressable
      onPress={onPress}
      className={`
        flex-row items-center justify-center w-full h-[56px] gap-[10px]
        bg-white border-[1.18px] border-[#E5E7EB] rounded-[18px]
        active:bg-gray-50 ${className}
      `}
      style={{
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2, // Android shadow fallback
      }}
    >
      {/* Icon Wrapper (Exact 20px x 20px spec) */}
      <View className="w-[20px] h-[20px] items-center justify-center">
        <Ionicons
          name={iconName}
          size={20}
          color={isGoogle ? "#4285F4" : "#111827"}
        />
      </View>

      {/* Button Text */}
      <Text className="text-[16px] leading-[24px] font-medium text-[#111827] text-center">
        {title}
      </Text>
    </Pressable>
  );
};