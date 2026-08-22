import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export function SettingsMembershipRow() {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push('/(landlord)/profile/membership' as any)}
      style={({ pressed }) => pressed && styles.pressed}
    >
      {/* Inner View handles the horizontal layout */}
      <View style={styles.rowInner}>

        {/* Icon */}
        <View style={styles.iconCircle}>
          <Ionicons
            name="card-outline"
            size={17}
            color="#BFA92A"
          />
        </View>

        {/* Text */}
        <View style={styles.textBlock}>
          <Text style={styles.title}>
            Membership
          </Text>
        </View>

        {/* Chevron */}
        <Ionicons
          name="chevron-forward"
          size={16}
          color="#6B7FA3"
        />

      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.65,
  },

  /*
   * Same structure as SettingsRow
   */
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 16,
    paddingVertical: 16,

    backgroundColor: '#FDFEFF',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  /*
   * Membership icon
   */
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,

    backgroundColor: '#FDFAF0',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 12,
  },

  /*
   * Pushes chevron to the right
   */
  textBlock: {
    flex: 1,
    marginRight: 8,
  },

  title: {
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 20,
    color: '#0D1B2E',
  },
});