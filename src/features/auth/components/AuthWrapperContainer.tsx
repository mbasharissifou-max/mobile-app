import React, { ReactNode } from "react";
import { View, ViewStyle, StyleProp } from "react-native";

interface AuthWrapperContainerProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string;
}

export default function AuthWrapperContainer({
  children,
  style,
  className = "",
}: AuthWrapperContainerProps) {
  return (
    <View
      style={style}
      className={`
        w-full p-6 rounded-[28px]
        bg-[#FFFFFFB8]
        border-[1.18px] border-white/65
        shadow-2xl shadow-slate-900/10
        elevation-8
        ${className}
      `}
    >
      {children}
    </View>
  );
}