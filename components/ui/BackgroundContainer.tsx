import React from "react";
import { ImageBackground, StyleSheet, StatusBar, Platform, View } from "react-native";

export default function BackgroundContainer({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string 
}) {
  return (
    <ImageBackground
      source={require("../../assets/bg.png")} // Path to your exported Figma image
      resizeMode="cover" // ✅ This prevents stretching! It scales perfectly to fill the screen.
      className={`flex-1 ${className}`}
      style={{
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
        backgroundColor: '#F2F4F8', // Fallback color while image loads
      }}
    >
      {/* 
        By wrapping children in a View with flex-1, we ensure all your 
        buttons and text sit perfectly on top of the image. 
      */}
      <View className="flex-1">
        {children}
      </View>
    </ImageBackground>
  );
}