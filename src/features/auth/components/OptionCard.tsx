import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface OptionCardProps {
  title: string;
  subtitle: string;
  selected: boolean;
  onPress: () => void;
  iconName: keyof typeof Ionicons.glyphMap;
  unselectedIconColors?: readonly [string, string, ...string[]];
}

export const OptionCard = ({
  title,
  subtitle,
  selected,
  onPress,
  iconName,
  // Fixed: Provided at least 2 colors for LinearGradient
  unselectedIconColors = ["#787F8C", "#4B5563"], 
}: OptionCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, selected && styles.buttonSelected]}
    >
      {/* Left Icon Container */}
      <LinearGradient
        colors={selected ? ["#163B73", "#275DAD"] : unselectedIconColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconContainer}
      >
        <Ionicons name={iconName} size={22} color="#FFFFFF" />
      </LinearGradient>

      {/* Middle Text Container */}
      <View style={styles.textContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.subtitleText}>{subtitle}</Text>
      </View>

      {/* Right Checkmark / Selection Indicator */}
      {selected ? (
        <LinearGradient
          colors={["#163B73", "#275DAD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.selectedBadge}
        >
          <Ionicons name="checkmark" size={13} color="#FFFFFF" />
        </LinearGradient>
      ) : (
        <View style={styles.unselectedBadge} />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 14,
    borderRadius: 20,
    borderWidth: 1.18,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
  },
  buttonSelected: {
    backgroundColor: "#E2E8F0",
    borderColor: "#163B73",
    shadowColor: "#163B73",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  titleText: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 21,
    color: "#111827",
  },
  subtitleText: {
    fontFamily: "Inter",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 17,
    color: "#6B7280",
    marginTop: 2,
  },
  selectedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  unselectedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
});