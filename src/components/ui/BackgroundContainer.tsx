import React from "react";
import { ImageBackground, StatusBar, View, ScrollView } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Toaster } from "./Toaster";

function BackgroundContainerInner({
  children,
  className = "",
  scrollable = false,
  contentPadding,
}: {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
  contentPadding?: number;
}) {
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      // Change this to a relative path based on your actual file location
      source={require("../../../assets/bg.png")}
      resizeMode="cover"
      className={`flex-1 ${className}`}
      style={{ backgroundColor: "#F2F4F8" }}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {scrollable ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingTop: insets.top + (contentPadding ?? 0),
            padding: contentPadding,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View
          className="flex-1"
          style={{
            paddingTop: insets.top,
            padding: contentPadding,
          }}
        >
          {children}
        </View>
      )}

      <Toaster />
    </ImageBackground>
  );
}

export default function BackgroundContainer(props: {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
  contentPadding?: number;
}) {
  return (
    <SafeAreaProvider>
      <BackgroundContainerInner {...props} />
    </SafeAreaProvider>
  );
}