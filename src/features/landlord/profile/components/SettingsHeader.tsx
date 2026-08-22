// src/features/landlord/profile/components/SettingsHeader.tsx

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export function SettingsHeader() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Left: back button + title */}
      <View style={styles.leftGroup}>
  

        <Text style={styles.title}>Settings</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Account Settings"
        onPress={() => router.push('/(landlord)/profile/settings-hub' as any)}
        hitSlop={8}
          style={styles.settingsButton}
      >
  <Ionicons name="settings-outline" size={15} color="#163B73" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    borderWidth: 1.17,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.65,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    lineHeight: 28,
    color: '#1A2A3A',
  },
  settingsButton: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
},});