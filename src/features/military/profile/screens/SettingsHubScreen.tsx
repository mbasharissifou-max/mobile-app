import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';
import { MenuSection } from '../components/MenuSection';
import type { MenuSectionData } from '../types/profile.types';

const ACCOUNT_SECTION: MenuSectionData = {
  title: 'Account',
  items: [
    {
      id: 'edit-profile',
      icon: 'create-outline',
      label: 'Edit Profile',
      iconBg: '#EFF6FF',
      iconColor: '#155DFC',
      route: '/(military)/profile/edit',
    },
    {
      id: 'change-password',
      icon: 'lock-closed-outline',
      label: 'Change Password',
      iconBg: '#FEF2F2',
      iconColor: '#EF4444',
      route: '/(military)/profile/settings/change-password',
    },
    {
      id: 'security',
      icon: 'shield-checkmark-outline',
      label: 'Security & Delete Account',
      iconBg: '#FEF2F2',
      iconColor: '#EF4444',
      route: '/(military)/profile/settings/security',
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

        <MenuSection section={ACCOUNT_SECTION} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
});