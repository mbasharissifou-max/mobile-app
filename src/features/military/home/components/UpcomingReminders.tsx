import React from "react";
import { View, Text, useWindowDimensions, StyleSheet, Platform, TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useRouter } from "expo-router";
import { colors } from '../../../../shared/theme';
import type { Reminder } from '../types/home.types';

// Chevron Right Icon vector from Figma
const ChevronRightIcon = ({ size }: { size: number }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <Path
      d="M6 12L10 8L6 4"
      stroke={colors.textPrimary}
      strokeWidth={1.33185}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

interface UpcomingRemindersProps {
  /** Incomplete PCS tasks from GET /pcs/dashboard, soonest due first. */
  reminders: Reminder[];
}

export const UpcomingReminders = ({ reminders }: UpcomingRemindersProps) => {
  const { width } = useWindowDimensions();
  const sc = width / 393;
  const router = useRouter();

  const handleReminderPress = (taskId?: string) => {
    if (taskId) {
      router.push({
        pathname: '/(military)/pcs/[id]',
        params: { id: taskId },
      } as any);
    }
  };

  return (
    <View style={[styles.outerContainer, { paddingHorizontal: 20 * sc }]}>
      {/* Section Heading */}
      <Text style={[styles.sectionTitle, { fontSize: 17 * sc, lineHeight: 26 * sc }]}>
        Upcoming Reminders
      </Text>

      {/* Glassmorphism Outer Card */}
      <View
        style={[
          styles.glassCard,
          {
            width: 353 * sc,
            borderRadius: 28 * sc,
            padding: 16 * sc,
            marginTop: 12 * sc,
          },
        ]}
      >
        <View style={styles.listContainer}>
          {reminders.map((rem, index) => {
            const isLast = index === reminders.length - 1;

            return (
              <TouchableOpacity
                key={rem.id}
                activeOpacity={0.7}
                onPress={() => handleReminderPress(rem.taskId)}
                style={[
                  styles.itemRow,
                  {
                    paddingVertical: 14 * sc,
                    gap: 16 * sc,
                  },
                  !isLast && { borderBottomWidth: 1.17301, borderBottomColor: colors.mutedBg },
                ]}
              >
                {/* Dot Status Indicator */}
                <View
                  style={[
                    styles.dot,
                    {
                      width: 11.99 * sc,
                      height: 11.99 * sc,
                      backgroundColor: rem.dotColor,
                      borderRadius: 100,
                    },
                  ]}
                />

                {/* Reminder Title */}
                <Text
                  numberOfLines={1}
                  style={[styles.reminderTitle, { fontSize: 14 * sc, lineHeight: 21 * sc }]}
                >
                  {rem.title}
                </Text>

                {/* Date Tag */}
                <Text
                  style={[
                    styles.dateText,
                    {
                      color: rem.textColor,
                      fontSize: 12 * sc,
                      lineHeight: 18 * sc,
                    },
                  ]}
                >
                  {rem.date}
                </Text>

                {/* Chevron Arrow */}
                <ChevronRightIcon size={15.98 * sc} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: "100%",
    paddingTop: 20,
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "700",
    color: colors.textPrimary,
    alignSelf: "flex-start",
  },
  glassCard: {
    backgroundColor: colors.surfaceCool,
    borderWidth: 1.17301,
    borderColor: "rgba(255, 255, 255, 0.8)",
    ...Platform.select({
      ios: {
        shadowColor: "rgba(22, 59, 115, 0.08)",
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 32,
        shadowOpacity: 1,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  listContainer: {
    width: "100%",
    flexDirection: "column",
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  dot: {
    flexShrink: 0,
  },
  reminderTitle: {
    flex: 1,
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "600",
    color: colors.textPrimary,
  },
  dateText: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "500",
    textAlign: "right",
  },
});