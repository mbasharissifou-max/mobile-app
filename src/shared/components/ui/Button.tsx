import React from "react";
import { Pressable, Text, ActivityIndicator, View, ViewStyle, TextStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "ghost";
  loading?: boolean;
  className?: string;
  icon?: React.ReactNode;
  style?: ViewStyle;       
  textStyle?: TextStyle;    
  // FIX: Use readonly tuple to satisfy LinearGradient's strict TypeScript types
  colors?: string | readonly [string, string, ...string[]]; 
}

export const Button = ({ 
  title, onPress, variant = "primary", loading, className, icon, style, textStyle, colors 
}: ButtonProps) => {
  const isPrimary = variant === "primary";
  const isGradient = Array.isArray(colors);
  const solidColor: string | undefined = !isGradient ? (colors as string) : undefined;
  
  // FIX: Cast the array to match the exact readonly type LinearGradient expects
  const gradientColors: readonly [string, string, ...string[]] = isGradient 
    ? (colors as readonly [string, string, ...string[]]) 
    : ["#163B73", "#275DAD"];

  // Default shadow (only for primary without a custom solid color)
  const defaultShadowStyle: ViewStyle = isPrimary && !solidColor ? {
    shadowColor: "#163B73",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 10,
  } : {};

  // Default layout (56px height, 18px radius, etc.)
  const defaultLayoutStyle: ViewStyle = {
    height: 56,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  };

  // Merge passed style with defaults
  const mergedLayoutStyle = { ...defaultLayoutStyle, ...style };

  const content = loading ? (
    <ActivityIndicator color={isPrimary && !solidColor ? "#fff" : "#275DAD"} />
  ) : (
    <>
      <Text 
        className={`font-bold text-xl ${isPrimary && !solidColor ? "text-white" : "text-[#163B73] font-semibold"}`} 
        style={textStyle}
      >
        {title}
      </Text>
      {icon}
    </>
  );

  return (
    <Pressable 
      onPress={onPress} 
      disabled={loading}
      className={`w-full ${className || ""} ${loading ? "opacity-70" : ""}`}
      style={defaultShadowStyle}
    >
      {isPrimary ? (
        solidColor ? (
          // Solid Color Background
          <View style={[mergedLayoutStyle, { backgroundColor: solidColor }]}>
            {content}
          </View>
        ) : (
          // Gradient Background (Default or Custom)
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 1 }}   
            style={mergedLayoutStyle}
          >
            {content}
          </LinearGradient>
        )
      ) : (
        // Ghost variant
        <View style={mergedLayoutStyle} className="bg-transparent">
          {content}
        </View>
      )}
    </Pressable>
  );
};