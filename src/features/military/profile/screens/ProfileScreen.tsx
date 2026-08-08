import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useProfile } from '../hooks/useProfile';
import { ProfileHeader } from '../components/ProfileHeader';
import { ProfileStats } from '../components/ProfileStats';
import { MenuSection } from '../components/MenuSection';
import { MENU_SECTIONS } from '../constants/profileData';
import { colors } from '@/shared/theme/colors';

export default function ProfileScreen() {
  const { userName, userEmail, userInitials, stats, handleSignOut } = useProfile();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.headerArea}>
          <Text style={styles.screenTitle}>Profile</Text>
        </View>

        {/* Profile Header */}
        <View style={styles.profileHeaderContainer}>
          <ProfileHeader
            initials={userInitials}
            name={userName}
            email={userEmail}
          />
        </View>

        {/* Stats */}
        <ProfileStats stats={stats} />

        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          {MENU_SECTIONS.map((section) => (
            <MenuSection key={section.title} section={section} />
          ))}
        </View>

        {/* Sign Out */}
        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>

        {/* Version */}
        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 120,
  },
  headerArea: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  screenTitle: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  profileHeaderContainer: {
    paddingHorizontal: 20,
  },
  menuContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  signOutButton: {
    marginHorizontal: 20,
    marginTop: 24,
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signOutText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: '#EF4444',
  },
  version: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 16,
  },
});