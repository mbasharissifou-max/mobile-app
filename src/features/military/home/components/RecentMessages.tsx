import React from "react";
import { View, Text, Image, Pressable, useWindowDimensions, StyleSheet, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from '../../../../shared/theme';
import { useRouter } from 'expo-router';
import type { Message } from '../types/home.types';

interface RecentMessagesProps {
  /** Mapped from GET /conversations, newest first (capped in the hook). */
  messages: Message[];
}

export const RecentMessages = ({ messages }: RecentMessagesProps) => {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const sc = width / 393;

  return (
    <View style={[styles.outerContainer, { paddingHorizontal: 20 * sc }]}>
      {/* Section Title + See All */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={[styles.sectionTitle, { fontSize: 17 * sc, lineHeight: 26 * sc }]}>
          Recent Messages
        </Text>
        <Pressable onPress={() => router.push('/(military)/messages' as any)}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.primaryLight }}>See All</Text>
        </Pressable>
      </View>

      {/* Glass Card List */}
      <View style={[styles.cardsList, { marginTop: 12 * sc, gap: 12 * sc }]}>
        {messages.map((msg) => (
          <Pressable
            key={msg.id}
            onPress={() => router.push(`/(military)/messages/${msg.conversationId}` as any)}
            style={[
              styles.glassCard,
              {
                borderRadius: 28 * sc,
                padding: 16 * sc,
                minHeight: 82.33 * sc,
              },
            ]}
          >
            <View style={[styles.innerRow, { gap: 12 * sc }]}>
              {/* Profile Avatar Image / Fallback */}
              {msg.avatar ? (
                <Image
                  source={typeof msg.avatar === "string" ? { uri: msg.avatar } : msg.avatar}
                  style={{
                    width: 47.98 * sc,
                    height: 47.98 * sc,
                    borderRadius: 16 * sc,
                  }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    width: 47.98 * sc,
                    height: 47.98 * sc,
                    borderRadius: 16 * sc,
                    backgroundColor: "rgba(39, 93, 173, 0.1)",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: colors.primaryLight, fontSize: 14 * sc, fontWeight: "700" }}>
                    {msg.initials || msg.sender?.charAt(0)}
                  </Text>
                </View>
              )}

              {/* Message Details */}
              <View style={styles.contentContainer}>
                {/* Header: Name and Timestamp */}
                <View style={styles.nameRow}>
                  <Text style={[styles.senderName, { fontSize: 14 * sc, lineHeight: 21 * sc }]}>
                    {msg.sender}
                  </Text>
                  <Text style={[styles.timeText, { fontSize: 11 * sc, lineHeight: 16 * sc }]}>
                    {msg.time}
                  </Text>
                </View>

                {/* Subtitle Message Body */}
                <Text
                  numberOfLines={1}
                  style={[styles.messageText, { fontSize: 13 * sc, lineHeight: 20 * sc, marginTop: 2 * sc }]}
                >
                  {msg.message}
                </Text>
              </View>

              {/* Unread Count Badge (Gradient Pill) */}
              {msg.unreadCount ? (
                <LinearGradient
                  colors={[colors.primary, colors.primaryLight]}
                  start={{ x: 0.0617, y: 0.5 }}
                  end={{ x: 0.9383, y: 0.5 }}
                  style={[
                    styles.badgeContainer,
                    {
                      width: 20 * sc,
                      height: 20 * sc,
                      borderRadius: 100,
                    },
                  ]}
                >
                  <Text style={[styles.badgeText, { fontSize: 10 * sc, lineHeight: 15 * sc }]}>
                    {msg.unreadCount}
                  </Text>
                </LinearGradient>
              ) : null}
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: "100%",
    paddingTop: 20,
  },
  sectionTitle: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "700",
    color: colors.textPrimary,
  },
  cardsList: {
    width: "100%",
  },
  glassCard: {
    width: "100%",
    backgroundColor: colors.surfaceCool,
    borderWidth: 1.17301,
    borderColor: "rgba(255, 255, 255, 0.8)",
    justifyContent: "center",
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
  innerRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  senderName: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "700",
    color: colors.textPrimary,
  },
  timeText: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "400",
    color: colors.textMuted,
  },
  messageText: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "400",
    color: colors.textSecondary,
  },
  badgeContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: Platform.OS === "ios" ? "Inter" : "sans-serif",
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },
});