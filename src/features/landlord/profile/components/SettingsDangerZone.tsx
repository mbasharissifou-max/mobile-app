import React from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  onSignOut: () => void;
}

export function SettingsDangerZone({ onSignOut }: Props) {
  const confirmDelete = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {},
        },
      ],
    );
  };

  const confirmSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: onSignOut,
        },
      ],
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* Delete Account */}
      <Pressable
        onPress={confirmDelete}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={styles.deleteRow}>
          {/* Icon */}
          <View style={styles.deleteIconCircle}>
            <Ionicons
              name="trash-outline"
              size={17}
              color="#EF4444"
            />
          </View>

          {/* Text */}
          <View style={styles.textBlock}>
            <Text style={styles.deleteText}>
              Delete Account
            </Text>
          </View>

        </View>
      </Pressable>

      {/* Sign Out */}
      <Pressable
        onPress={confirmSignOut}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={styles.signOutRow}>
          {/* Icon */}
          <View style={styles.signOutIconCircle}>
            <Ionicons
              name="log-out-outline"
              size={17}
              color="#EF4444"
            />
          </View>

          {/* Text */}
          <View style={styles.textBlock}>
            <Text style={styles.signOutText}>
              Sign Out
            </Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 16,
  },

  pressed: {
    opacity: 0.65,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /*
   * IMPORTANT:
   * The horizontal layout is on the INNER VIEW,
   * exactly like SettingsRow.
   */

  deleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },

  deleteIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,

    backgroundColor: 'rgba(239, 68, 68, 0.1)',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 12,
  },

  deleteText: {
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 20,
    color: '#EF4444',
  },

  signOutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,

    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1.17,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 16,
  },

  signOutIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,

    backgroundColor: 'rgba(239, 68, 68, 0.1)',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 12,
  },

  signOutText: {
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 20,
    color: '#EF4444',
  },

  textBlock: {
    flex: 1,
    marginRight: 8,
  },
});