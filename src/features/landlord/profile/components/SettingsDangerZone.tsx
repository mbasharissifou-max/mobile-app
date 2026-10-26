import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';

interface Props {
  onSignOut: () => void;
}

export function SettingsDangerZone({ onSignOut }: Props) {
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  return (
    <View style={styles.wrapper}>
      {/* Delete Account */}
      <Pressable
        onPress={() => setShowDeleteConfirm(true)}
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
        onPress={() => setShowSignOutConfirm(true)}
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

      <ConfirmModal
        visible={showDeleteConfirm}
        title="Delete Account?"
        message="Deleting your account is permanent and cannot be undone. You will be asked for your password on the next screen."
        confirmLabel="Continue"
        variant="danger"
        icon="trash-outline"
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          setShowDeleteConfirm(false);
          // The password check and the actual deletion live on the Security screen.
          router.push('/(landlord)/profile/settings/security' as any);
        }}
      />

      <ConfirmModal
        visible={showSignOutConfirm}
        title="Sign Out?"
        message="Are you sure you want to sign out?"
        confirmLabel="Sign Out"
        variant="danger"
        icon="log-out-outline"
        onCancel={() => setShowSignOutConfirm(false)}
        onConfirm={() => {
          setShowSignOutConfirm(false);
          onSignOut();
        }}
      />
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