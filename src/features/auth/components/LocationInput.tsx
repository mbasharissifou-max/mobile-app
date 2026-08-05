import React from "react";
import { View, Text, TextInput, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface LocationInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  leftIconName: keyof typeof Ionicons.glyphMap;
  leftIconBgColor?: string;
  leftIconColor?: string;
  rightIcon?: React.ReactNode;
  footer?: React.ReactNode;
}

export const LocationInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  leftIconName,
  leftIconBgColor = 'rgba(30, 58, 95, 0.07)',
  leftIconColor = '#1E3A5F',
  rightIcon,
  footer,
}: LocationInputProps) => {
  return (
    <View className="w-full">
      <Text className="text-[11px] font-semibold text-[#6B7C93] uppercase tracking-[1.1px] mb-2 px-1">
        {label}
      </Text>
      
      <View 
        className="bg-white rounded-2xl overflow-hidden"
        style={{
          shadowColor: "rgba(30, 58, 95, 0.07)",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 1,
          shadowRadius: 12,
          elevation: 3,
        }}
      >
        <View className="flex-row items-center p-4">
          {/* Left Icon */}
          <View 
            className="w-9 h-9 rounded-full items-center justify-center"
            style={{ backgroundColor: leftIconBgColor }}
          >
            <Ionicons name={leftIconName} size={16} color={leftIconColor} />
          </View>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#B0BCCC"
            className="flex-1 text-[15px] font-medium text-[#1E3A5F] mx-3"
          />

          {/* Right Element (GPS Button or Spinner) */}
          {rightIcon}
        </View>

        {/* Optional Footer (Divider + Use Location Link) */}
        {footer && (
          <>
            <View 
              className="w-full h-px" 
              style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)', marginHorizontal: 16 }} 
            />
            {footer}
          </>
        )}
      </View>
    </View>
  );
};