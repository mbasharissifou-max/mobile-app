import React from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors } from '../../../../shared/theme';

export const MovePlanCard = () => {
  const { width } = useWindowDimensions();

  // Dynamic Scaling Multiplier (Base screen width = 375px)
  const scale = width / 375;

  // Responsive dynamic values
  const fontSize = {
    subTitle: Math.round(11 * scale),
    mainTitle: Math.round(17 * scale),
    badge: Math.round(11 * scale),
    label: Math.round(12 * scale),
  };

  const dynamicStyles = {
    cardRadius: Math.round(28 * scale),
    iconBoxRadius: Math.round(16 * scale),
    iconSize: Math.round(24 * scale),
    trackHeight: Math.round(8 * scale),
  };

  return (
    <View style={styles.outerContainer}>
      <LinearGradient
        colors={["rgba(22, 59, 115, 0.92)", "rgba(39, 93, 173, 0.85)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { borderRadius: dynamicStyles.cardRadius }]}
      >
        {/* Top Header Row */}
        <View style={styles.topRow}>
          <View style={styles.leftGroup}>
            <View
              style={[
                styles.iconBox,
                {
                  borderRadius: dynamicStyles.iconBoxRadius,
                  width: 44 * scale,
                  height: 44 * scale,
                },
              ]}
            >
              <Ionicons
                name="airplane-outline"
                size={dynamicStyles.iconSize}
                color="#FFFFFF"
              />
            </View>
<View style={styles.titleContainer}>
  <Text
    style={[
      styles.subTitle,
      { fontSize: fontSize.subTitle, lineHeight: fontSize.subTitle * 1.4 },
    ]}
  >
    CURRENT MOVE
  </Text>

  {/* FIXED: Wrap titles and arrow together in a horizontal row */}
  <View style={styles.titleRow}>
    <Text
      style={[
        styles.mainTitle,
        { fontSize: fontSize.mainTitle, lineHeight: fontSize.mainTitle * 1.3 },
      ]}
      numberOfLines={1}
    >
      Chicago
    </Text>

    <Ionicons
      name="arrow-forward"
      size={fontSize.mainTitle * 0.85}
      color="#FFFFFF"
      style={styles.arrowIcon}
    />

    <Text
      style={[
        styles.mainTitle,
        { fontSize: fontSize.mainTitle, lineHeight: fontSize.mainTitle * 1.3 },
      ]}
      numberOfLines={1}
    >
      Texas
    </Text>
  </View>
</View>
          </View>

          <View style={styles.badge}>
            <Text
              style={[
                styles.badgeText,
                { fontSize: fontSize.badge, lineHeight: fontSize.badge * 1.4 },
              ]}
            >
              Planning
            </Text>
          </View>
        </View>

        {/* Bottom Progress Row */}
        <View style={styles.bottomSection}>
          <View style={styles.labelsRow}>
            <Text
              style={[
                styles.progressLabel,
                { fontSize: fontSize.label, lineHeight: fontSize.label * 1.4 },
              ]}
            >
              Move Progress
            </Text>
            <Text
              style={[
                styles.dateLabel,
                { fontSize: fontSize.label, lineHeight: fontSize.label * 1.4 },
              ]}
            >
              Move Date: Aug 15
            </Text>
          </View>

          {/* Progress Bar Track */}
          <View
            style={[
              styles.progressTrack,
              { height: dynamicStyles.trackHeight },
            ]}
          >
            <LinearGradient
              colors={[colors.accent, colors.accentXLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.progressFill}
            />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: "100%",
    paddingHorizontal: "5%",
    paddingTop: "4%",
    alignItems: "center",
  },
  card: {
    width: "100%",
    padding: "5.5%",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  leftGroup: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: "3%",
  },
  iconBox: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "4%",
  },
titleContainer: {
  flex: 1,
},
// ADD THIS NEW STYLE:
titleRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 2,
},
subTitle: {
  fontWeight: "500",
  color: "rgba(255, 255, 255, 0.6)",
  letterSpacing: 0.55,
  textTransform: "uppercase",
},
mainTitle: {
  fontWeight: "700",
  color: "#FFFFFF",
  // REMOVE 'marginTop: 2' here since titleRow handles it
},
arrowIcon: {
  marginHorizontal: 6,
},
  badge: {
    backgroundColor: "rgba(244, 197, 66, 0.25)",
    paddingHorizontal: "3.5%",
    paddingVertical: "1.5%",
    borderRadius: 999,
  },
  badgeText: {
    fontWeight: "600",
    color: colors.accent,
  },
  bottomSection: {
    marginTop: "5%",
    width: "100%",
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2%",
  },
  progressLabel: {
    color: "rgba(255, 255, 255, 0.7)",
  },
  dateLabel: {
    color: "rgba(255, 255, 255, 0.7)",
  },
  progressTrack: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    width: "38%",
    borderRadius: 999,
  },
});
