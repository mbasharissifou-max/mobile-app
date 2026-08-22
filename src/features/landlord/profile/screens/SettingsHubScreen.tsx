// src/features/landlord/profile/screens/SettingsHubScreen.tsx

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Text, Pressable } from 'react-native';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

import { SettingsSection }       from '../components/SettingsSection';
import { SettingsMembershipRow } from '../components/SettingsMembershipRow';
import type { SettingsSectionData } from '../types/profile.types';

const ACCOUNT_SECTION: SettingsSectionData = {
  title: 'Account',
  items: [
    {
      id: 'edit-profile',
      icon: 'person-outline',
      label: 'Edit Profile',
      route: '/(landlord)/profile/edit',
    },
    {
      id: 'change-password',
      icon: 'lock-closed-outline',
      label: 'Change Password',
      route: '/(landlord)/profile/settings/security',
    },
  ],
};

export default function SettingsHubScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Account</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.body}>
          <SettingsSection section={ACCOUNT_SECTION} />

          <View style={styles.rowGap}>
            <SettingsMembershipRow />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  body: { marginHorizontal: 20, gap: 20 },
  rowGap: { marginTop: -12 },
});