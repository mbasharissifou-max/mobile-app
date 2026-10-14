// src/features/landlord/profile/screens/LandlordProfileScreen.tsx

import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

import { useLandlordProfile } from '../hooks/useLandlordProfile';
import { SUPPORT_SECTION } from '../constants/profileData';

import { SettingsHeader }        from '../components/SettingsHeader';
import { SettingsProfileCard }   from '../components/SettingsProfileCard';
import { SettingsSection }       from '../components/SettingsSection';
import { SettingsDangerZone }    from '../components/SettingsDangerZone';

export default function LandlordProfileScreen() {
  const insets               = useSafeAreaInsets();
  const { user, handleSignOut, refetch } = useLandlordProfile();
  const { refreshControl } = usePullToRefresh(refetch);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + 112,
          },
        ]}
      >
        <SettingsHeader />

        <View style={styles.content}>

          <SettingsProfileCard user={user} />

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