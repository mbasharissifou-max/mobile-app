import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface CheckboxProps {
  label: string;
  subtitle?: string;
  checked: boolean;
  onPress: () => void;
  required?: boolean;
}

export const Checkbox = ({
  label,
  subtitle,
  checked,
  onPress,
  required,
}: CheckboxProps) => {
  return (
    <Pressable onPress={onPress} className="flex-row items-start mb-3">
      {/* Checkbox Frame */}
      <View
        className={`w-5 h-5 rounded-md border-2 items-center justify-center mr-2 mt-0.5 ${
          checked
            ? "bg-[#163B73] border-[#163B73]"
            : "border-gray-300 bg-white"
        }`}
      >
        {checked && <Ionicons name="checkmark" size={14} color="white" />}
      </View>

      {/* Label & Optional Subtitle */}
      <View className="flex-1">
        <Text className="text-gray-600 font-medium text-base">{label}</Text>
        {subtitle && (
          <Text className="text-xs text-gray-400 mt-0.5">{subtitle}</Text>
        )}
      </View>
    </Pressable>
  );
};