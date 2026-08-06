import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad";
  error?: string;
  className?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = "default",
  error,
  className = "",
  iconName,
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = secureTextEntry;

  // Auto-detect left icon based on iconName, keyboardType, or Label string
  const getLeftIcon = (): keyof typeof Ionicons.glyphMap | null => {
    if (iconName) return iconName;

    const lowerLabel = label ? label.toLowerCase() : "";

    // Full Name detection
    if (lowerLabel.includes("name")) return "person-outline";

    // Phone Number detection
    if (keyboardType === "phone-pad" || lowerLabel.includes("phone")) {
      return "call-outline";
    }

    // Email detection
    if (keyboardType === "email-address" || lowerLabel.includes("email")) {
      return "mail-outline";
    }

    // Password detection
    if (isPassword || lowerLabel.includes("password")) {
      return "lock-closed-outline";
    }

    return null;
  };

  const leftIcon = getLeftIcon();

  return (
    <View className={`mb-4 w-full ${className}`}>
      {/* Label */}
      {label && (
        <Text className="text-base font-semibold text-text-primary mb-2">
          {label}
        </Text>
      )}

      {/* Input Container */}
      <View
        className={`
          flex-row items-center w-full bg-card px-4 h-[56px] gap-[12px]
          rounded-[16px] border-[1.18px]
          ${
            error
              ? "border-error"
              : isFocused
              ? "border-primary-light"
              : "border-border"
          }
        `}
        style={{
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 6,
          elevation: 2,
        }}
      >
        {/* Auto-rendered Left Icon */}
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={18}
            color={isFocused ? "#275DAD" : "#9CA3AF"} // Icon colors can stay hex or move to theme later
          />
        )}

        {/* Text Input Field */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(17, 24, 39, 0.5)"
          keyboardType={keyboardType}
          autoCapitalize="none"
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 text-[15px] leading-[18px] text-text-primary font-normal p-0"
        />

        {/* Password Eye Toggle */}
        {isPassword && (
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={18}
              color="#9CA3AF"
            />
          </Pressable>
        )}
      </View>

      {/* Error Message */}
      {error && <Text className="text-error text-xs mt-1">{error}</Text>}
    </View>
  );
};