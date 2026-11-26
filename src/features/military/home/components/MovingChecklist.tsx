import React from "react";
import { View, Text, useWindowDimensions, StyleSheet, Platform, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { colors } from "@/shared/theme/colors";
import type { ChecklistSummary } from "../types/home.types";
// --- Checkmark Icon inside the step circles ---
const CheckIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <Path
      d="M2.33 7L5.25 9.92L11.67 3.5"
      stroke="#FFFFFF"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

interface MovingChecklistProps {
  /** From GET /pcs/dashboard — completedCount / totalCount / task badges. */
  checklist: ChecklistSummary;
}

export const MovingChecklist = ({ checklist }: MovingChecklistProps) => {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const sc = width / 393;

  const completedSteps = checklist.completedCount;
  const totalSteps = checklist.totalCount;
  const progressPercent = checklist.progressPercent;

  // Still exactly six badge slots as designed. Real task statuses fill
  // them left-to-right; any remaining slots render as inactive.
  const badges = Array.from({ length: 6 }, (_, index) => ({
    completed: checklist.badges[index]?.completed ?? false,
  }));

  return (
    <Pressable style={[styles.outerContainer, { paddingHorizontal: 20 * sc }]} onPress={() => router.navigate('/(military)/pcs' as any)} accessibilityRole="button" accessibilityLabel="Open your moving checklist">
      <View style={[styles.glassCard, { borderRadius: 28 * sc, padding: 20 * sc }]}>
        {/* Header Row: Title/Subtitle vs Count */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Moving Checklist</Text>
            <Text style={styles.subtitle}>Today's Progress</Text>
          </View>
          <Text style={styles.counterText}>
            {completedSteps}/{totalSteps}
          </Text>
        </View>

        {/* Progress Bar Track */}
        <View style={[styles.progressTrack, { marginTop: 12 * sc }]}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            start={{ x: 0.0617, y: 0.5 }}
            end={{ x: 0.9383, y: 0.5 }}
            style={[styles.progressFill, { width: `${progressPercent}%` }]}
          />
        </View>

        {/* Step Badges Row */}
        <View style={[styles.badgesRow, { marginTop: 16 * sc }]}>
          {badges.map((badge, index) =>
            badge.completed ? (
              <LinearGradient
                key={index}
                colors={[colors.primary, colors.primaryLight]}
                start={{ x: 0.0617, y: 0.5 }}
                end={{ x: 0.9383, y: 0.5 }}
                style={[
                  styles.badge,
                  { width: 28 * sc, height: 28 * sc, borderRadius: 100 },
                ]}
              >
                <CheckIcon />
              </LinearGradient>
            ) : (
              <View
                key={index}
                style={[
                  styles.inactiveBadge,
                  { width: 28 * sc, height: 28 * sc, borderRadius: 100 },
                ]}
              />
            )
          )}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: "100%",
    paddingTop: 20,
    alignItems: "center",
  },
  glassCard: {
    width: "100%",
    backgroundColor: "#FAFCFF",
    borderWidth: 1.17301,
    borderColor: "rgba(255, 255, 255, 0.8)",
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 32,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontWeight: "700",
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    marginTop: 2,
  },
  counterText: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontWeight: "700",
    fontSize: 22,
    lineHeight: 33,
    textAlign: "right",
    color: colors.primary,
  },
  progressTrack: {
    width: "100%",
    height: 10,
    backgroundColor: colors.mutedBg,
    borderRadius: 100,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 100,
  },
  badgesRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    justifyContent: "center",
    alignItems: "center",
  },
  inactiveBadge: {
    backgroundColor: "rgba(22, 59, 115, 0.1)",
  },
});