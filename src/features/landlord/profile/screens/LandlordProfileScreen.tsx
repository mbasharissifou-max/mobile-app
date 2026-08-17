// src/features/landlord/profile/screens/LandlordProfileScreen.tsx
//
// Lean orchestrator — all visual work is delegated to components.
// Matches Figma "Settings" screen for the landlord Profile tab.

import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

import { useLandlordProfile } from '../hooks/useLandlordProfile';
import { SECURITY_SECTION, SUPPORT_SECTION } from '../constants/profileData';

import { SettingsHeader }        from '../components/SettingsHeader';
import { SettingsProfileCard }   from '../components/SettingsProfileCard';
import { SettingsSection }       from '../components/SettingsSection';
import { SettingsMembershipRow } from '../components/SettingsMembershipRow';
import { SettingsDangerZone }    from '../components/SettingsDangerZone';

export default function LandlordProfileScreen() {
  const insets               = useSafeAreaInsets();
  const { user, handleSignOut } = useLandlordProfile();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Background gradient: 160deg, #FAFBFC → #F0F6FF → #F5F8FC */}
      <LinearGradient
        colors={['#FAFBFC', '#F0F6FF', '#F5F8FC']}
        locations={[0.0849, 0.5, 0.9151]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top,
            // clear the floating tab bar (80px height + 16px margin bottom)
            paddingBottom: insets.bottom + 112,
          },
        ]}
      >
        {/* ── Header: back button + "Settings" title ── */}
        <SettingsHeader />

        {/* ── All sections: 20px horizontal padding ── */}
        <View style={styles.content}>

          {/* Profile glass card */}
          <SettingsProfileCard user={user} />

          {/* Security section — 20px top gap */}
          <View style={styles.sectionGap}>
            <SettingsSection section={SECURITY_SECTION} />
          </View>

          {/* Membership standalone row — 8px top gap (same as card gap) */}
          <View style={styles.rowGap}>
            <SettingsMembershipRow />
          </View>

          {/* Support section — 20px top gap */}
          <View style={styles.sectionGap}>
            <SettingsSection section={SUPPORT_SECTION} />
          </View>

          {/* Danger zone: Delete Account + Sign Out — 20px top gap */}
          <View style={styles.sectionGap}>
            <SettingsDangerZone onSignOut={handleSignOut} />
          </View>

        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  // 20px gap before Security / Support / Danger sections
  sectionGap: {
    marginTop: 20,
  },
  // 8px gap before Membership (matching the card gap inside sections)
  rowGap: {
    marginTop: 8,
  },
});