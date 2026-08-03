import React from "react";
import { Pressable, Text, ActivityIndicator, View, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "ghost";
  loading?: boolean;
  className?: string;
  icon?: React.ReactNode; // <-- Added optional icon prop
}

export const Button = ({ title, onPress, variant = "primary", loading, className, icon }: ButtonProps) => {
  const isPrimary = variant === "primary";

  // Exact Figma specs for box-shadow: 0px 20px 40px rgba(22, 59, 115, 0.18)
  const shadowStyle: ViewStyle = {
    shadowColor: "#163B73",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 10, // Android approximation for the shadow
  };

  // Shared layout style for both Primary and Ghost variants
  const layoutStyle: ViewStyle = {
    height: 56,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6, // Exact gap from Figma
  };

  return (
    <Pressable 
      onPress={onPress} 
      disabled={loading}
      className={`w-full ${className} ${loading ? 'opacity-70' : ''}`}
      style={shadowStyle}
    >
      {isPrimary ? (
        // 135deg linear gradient: #163B73 0%, #275DAD 100%
        <LinearGradient
          colors={["#163B73", "#275DAD"]}
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 1 }}   
          style={layoutStyle}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              {/* Render icon if provided */}
           
              <Text className="text-white font-bold text-xl">
                {title}
              </Text>
                 {icon}
            </>
          )}
        </LinearGradient>
      ) : (
        // Ghost variant fallback
        <View 
          style={layoutStyle}
          className="bg-transparent"
        >
          {loading ? (
            <ActivityIndicator color="#275DAD" />
          ) : (
            <>
              {/* Render icon if provided */}
          
              <Text className="text-[#163B73] font-semibold text-xl">
                {title}
              </Text>
                  {icon}
            </>
          )}
        </View>
      )}
    </Pressable>
  );
};