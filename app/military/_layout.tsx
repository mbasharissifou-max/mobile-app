import React from "react";
import { View, Text, TouchableOpacity, useWindowDimensions, StyleSheet, Platform } from "react-native";
import { Tabs } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MovePlanProvider } from "@//shared/context/MovePlanContext";

// --- SVG Icons copied directly from Figma Export ---

 const HomeIcon = ({ color = "#163B73" }: { color?: string }) => (
  <Svg width={19} height={20} viewBox="0 0 19 20" fill="none">
    <Path
      d="M0.824768 7.24008L9.07248 0.825195L17.3202 7.24008V17.3206C17.3202 17.8067 17.1271 18.2729 16.7834 18.6166C16.4396 18.9603 15.9735 19.1534 15.4874 19.1534H2.65759C2.1715 19.1534 1.70531 18.9603 1.36159 18.6166C1.01787 18.2729 0.824768 17.8067 0.824768 17.3206V7.24008Z"
      stroke={color}
      strokeWidth={1.64954}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const PCSIcon = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Path
      opacity={0.3}
      d="M15.5833 10.083H17.4167V11.9163H15.5833V13.7497H17.4167V15.583H15.5833V17.4163H19.25V4.58301H11V5.86634L15.5833 9.13884V10.083ZM15.5833 6.41634H17.4167V8.24967H15.5833V6.41634Z"
      fill={color}
    />
    <Path
      d="M9.16666 2.75V4.55583L10.0467 5.18833L11 5.86667V4.58333H19.25V17.4167H15.5833V19.25H21.0833V2.75H9.16666Z"
      fill={color}
    />
    <Path
      opacity={0.3}
      d="M2.75 11.0003V17.417H4.58333V12.8337H10.0833V17.417H11.9167V11.0003L7.33333 7.79199L2.75 11.0003Z"
      fill={color}
    />
    <Path
      d="M15.5833 6.41667H17.4167V8.25H15.5833V6.41667ZM15.5833 10.0833H17.4167V11.9167H15.5833V10.0833ZM15.5833 13.75H17.4167V15.5833H15.5833V13.75ZM0.916656 10.0833V19.25H6.41666V14.6667H8.24999V19.25H13.75V10.0833L7.33332 5.5L0.916656 10.0833ZM11.9167 17.4167H10.0833V12.8333H4.58332V17.4167H2.74999V11L7.33332 7.79167L11.9167 11V17.4167Z"
      fill={color}
    />
  </Svg>
);

const MessagesIcon = ({ color }: { color: string }) => (
  <Svg width={19} height={19} viewBox="0 0 19 19" fill="none">
    <Path
      d="M17.3202 11.8221C17.3202 12.3082 17.1271 12.7744 16.7834 13.1181C16.4396 13.4619 15.9735 13.655 15.4874 13.655H4.49042L0.824768 17.3206V2.65802C0.824768 2.17192 1.01787 1.70574 1.36159 1.36202C1.70531 1.0183 2.1715 0.825195 2.65759 0.825195H15.4874C15.9735 0.825195 16.4396 1.0183 16.7834 1.36202C17.1271 1.70574 17.3202 2.17192 17.3202 2.65802V11.8221Z"
      stroke={color}
      strokeWidth={1.64954}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ProfileIcon = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <Path
      d="M18.3282 19.2446V17.4117C18.3282 16.4396 17.942 15.5072 17.2546 14.8197C16.5672 14.1323 15.6348 13.7461 14.6626 13.7461H7.3313C6.35911 13.7461 5.42674 14.1323 4.73929 14.8197C4.05185 15.5072 3.66565 16.4396 3.66565 17.4117V19.2446"
      stroke={color}
      strokeWidth={1.64954}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10.9969 10.0803C13.0214 10.0803 14.6626 8.43916 14.6626 6.41467C14.6626 4.39019 13.0214 2.74902 10.9969 2.74902C8.97247 2.74902 7.3313 4.39019 7.3313 6.41467C7.3313 8.43916 8.97247 10.0803 10.9969 10.0803Z"
      stroke={color}
      strokeWidth={1.64954}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// --- Custom Tab Bar Component ---

// 1. Type the props parameter as `any` to prevent React Navigation vs Expo Router type mismatch
const CustomTabBar = ({ state, navigation }: any) => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const sc = width / 393;
  const barWidth = 360.99 * sc;

  const tabConfig = [
    { label: "Home", renderIcon: (c: string) => <HomeIcon color={c} /> },
    { label: "PCS", renderIcon: (c: string) => <PCSIcon color={c} /> },
    { label: "Messages", renderIcon: (c: string) => <MessagesIcon color={c} /> },
    { label: "Profile", renderIcon: (c: string) => <ProfileIcon color={c} /> },
  ];

  return (
    <View
      style={[
        styles.floatingContainer,
        {
          bottom: Math.max(insets.bottom + 8, 20 * sc),
          left: (width - barWidth) / 2,
          width: barWidth,
          height: 81.3 * sc,
          borderRadius: 28 * sc,
        },
      ]}
    >
      <View style={[styles.innerAutoLayout, { gap: 31 * sc }]}>
        {/* 2. Type route parameter inline without external imports */}
        {state.routes.map((route: { key: string; name: string }, index: number) => {
          const isFocused = state.index === index;
          const activeColor = "#163B73";
          const inactiveColor = "#99A1AF";
          const color = isFocused ? activeColor : inactiveColor;
          const config = tabConfig[index];

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={[
                styles.buttonItem,
                {
                  paddingVertical: 4 * sc,
                  paddingHorizontal: 4 * sc,
                  gap: 4 * sc,
                  borderRadius: 16 * sc,
                },
              ]}
            >
              <View style={{ width: 22 * sc, height: 22 * sc, alignItems: "center", justifyContent: "center" }}>
                {config?.renderIcon(color)}
              </View>

              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    color,
                    fontSize: 10 * sc,
                    lineHeight: 15 * sc,
                  },
                ]}
              >
                {config?.label}
              </Text>

              <View style={{ height: 2 * sc, width: 15.98 * sc, alignItems: "center" }}>
                {isFocused && (
                  <LinearGradient
                    colors={["#163B73", "#275DAD"]}
                    start={{ x: 0.0617, y: 0.5 }}
                    end={{ x: 0.9383, y: 0.5 }}
                    style={{
                      width: 15.98 * sc,
                      height: 2 * sc,
                      borderRadius: 100,
                    }}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default function MilitaryLayout() {
  return (
    <MovePlanProvider>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="search" />
        <Tabs.Screen name="messages" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </MovePlanProvider>
  );
}

const styles = StyleSheet.create({
  floatingContainer: {
    position: "absolute",
    backgroundColor: "#FCFDFE",
    borderWidth: 1.17301,
    borderColor: "rgba(255, 255, 255, 0.8)",
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#163B73",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 32,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  innerAutoLayout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  buttonItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontWeight: "700",
    textAlign: "center",
  },
});