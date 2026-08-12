import React from 'react';

import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import type {
  RecentUtilityConnection,
} from '../types/utility.types';

import {
  GlassCard,
} from './GlassCard';

import {
  UtilityStatusPill,
} from './UtilityStatusPill';

interface RecentlyConnectedCardProps {
  connection:
    RecentUtilityConnection;

  onPress: () => void;
}

export function RecentlyConnectedCard({
  connection,
  onPress,
}: RecentlyConnectedCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open ${connection.name}`}
      style={({ pressed }) => [
        styles.pressable,

        pressed &&
          styles.pressed,
      ]}
    >
      <GlassCard style={styles.card}>
        <LinearGradient
          colors={[
            '#163B73',
            '#275DAD',
          ]}
          start={{
            x: 0,
            y: 0,
          }}
          end={{
            x: 1,
            y: 1,
          }}
          style={styles.avatar}
        >
          <Text
            allowFontScaling={false}
            style={styles.initials}
          >
            {connection.initials}
          </Text>
        </LinearGradient>

        <View
          style={styles.information}
        >
          <Text
            allowFontScaling={false}
            style={styles.name}
            numberOfLines={1}
          >
            {connection.name}
          </Text>

          <Text
            allowFontScaling={false}
            style={styles.subtitle}
            numberOfLines={1}
          >
            {connection.subtitle}
          </Text>
        </View>

        <UtilityStatusPill
          label={
            connection.statusLabel
          }
          variant={
            connection.status ===
            'connected'
              ? 'success'
              : 'pending'
          }
          width={
            connection.status ===
            'connected'
              ? 74
              : 60
          }
        />
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
    height: 66,
  },

  pressed: {
    opacity: 0.8,
  },

  /*
   * Figma:
   * width: 353
   * height: 66
   * padding: 12
   */
  card: {
    width: '100%',
    height: 66,

    padding: 12,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 12,
  },

  /*
   * Figma:
   * 40 × 40
   */
  avatar: {
    width: 40,
    height: 40,

    borderRadius: 20,

    justifyContent:
      'center',

    alignItems: 'center',

    ...Platform.select({
      ios: {
        shadowColor:
          '#000000',

        shadowOffset: {
          width: 0,
          height: 4,
        },

        shadowOpacity: 0.1,

        shadowRadius: 6,
      },

      android: {
        elevation: 4,
      },
    }),
  },

  initials: {
    fontFamily:
      'Inter_700Bold',

    fontSize: 14,
    lineHeight: 20,

    color: '#FFFFFF',

    includeFontPadding:
      false,
  },

  information: {
    flex: 1,

    minWidth: 0,
  },

  name: {
    fontFamily:
      'Inter_700Bold',

    fontSize: 13,
    lineHeight: 20,

    color: '#163B73',

    includeFontPadding:
      false,
  },

  subtitle: {
    fontFamily:
      'Inter_400Regular',

    fontSize: 11,
    lineHeight: 16,

    color: '#99A1AF',

    includeFontPadding:
      false,
  },
});