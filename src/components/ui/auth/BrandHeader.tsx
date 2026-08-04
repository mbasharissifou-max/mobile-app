import React from "react";
import { View, Text, StyleProp, ViewStyle } from "react-native";
import AuthIcon from "@assets/illustrations/houseops_logo.svg";

interface BrandHeaderProps {
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export const BrandHeader = ({ className = "", style }: BrandHeaderProps) => {
  return (
    <View
      style={style}
      className={`flex-row items-center w-full mb-6 ${className}`}
    >
      {/* Icon */}
      <AuthIcon width={40} height={40} />

      {/* Text Container aligned with flex-row */}
      <View className="flex-row items-center ml-3">
        <Text className="text-2xl font-extrabold text-[#163B73] tracking-tight includeFontPadding-false">
          House
        </Text>
        <Text className="text-2xl font-extrabold text-[#275DAD] tracking-tight includeFontPadding-false">
          Ops
        </Text>
      </View>
    </View>
  );
};