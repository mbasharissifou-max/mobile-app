import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useProfile } from '../hooks/useProfile';
import { ProfileCard } from '../components/ProfileCard';
import { ProfileStats } from '../components/ProfileStats';
import { MenuSection } from '../components/MenuSection';
import {
  ACCOUNT_SECTIONS,
  GENERAL_SECTIONS,
  SECURITY_SECTIONS,
} from '../constants/profileData';

export default function ProfileScreen() {
  const {
    userName,
    userEmail,
    userPhone,
    userLocation,
    userInitials,
    pcsStatus,
    reportDate,
    stats,
    handleSignOut,
  } = useProfile();

  const confirmSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: handleSignOut },
    ]);
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Top nav bar */}
      <View style={styles.navbar}>
        <View style={styles.navbarPlaceholder} />
        <Text style={styles.navbarTitle}>Profile</Text>
        <View style={styles.navbarPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Profile glass card */}
        <View style={styles.sectionSpacing}>
          <ProfileCard
            initials={userInitials}
            name={userName}
            email={userEmail}
            phone={userPhone}
            location={userLocation}
            pcsStatus={pcsStatus}
            reportDate={reportDate}
          />
        </View>

        {/* Stats row */}
        <ProfileStats stats={stats} />

        {/* Account menu group */}
        {ACCOUNT_SECTIONS.map((section) => (
          <MenuSection key={section.title} section={section} />
        ))}

        {/* General menu group */}
        {GENERAL_SECTIONS.map((section) => (
          <MenuSection key={section.title} section={section} />
        ))}

        {/* Security menu group */}
        {SECURITY_SECTIONS.map((section) => (
          <MenuSection key={section.title} section={section} />
        ))}

       {/* Action buttons */}
        <View style={styles.actionsContainer}>
          <Pressable
            onPress={confirmSignOut}
            style={({ pressed }) => [
              { width: '100%', opacity: pressed ? 0.7 : 1 }
            ]}
          >
            <View style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={18} color="#EF4444" />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    height: 61,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.6)',
  },
  navbarTitle: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: '#0D1B2E',
  },
  navbarPlaceholder: {
    width: 36,
  },
  content: {
    paddingBottom: 40,
  },
  sectionSpacing: {
    paddingTop: 16,
  },
actionsContainer: {
    // Replaced paddingHorizontal with alignItems to perfectly center the hardcoded 355px button
    alignItems: 'center', 
    paddingTop: 20,
    paddingBottom: 40,
    gap: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 355, // Literal Figma width
    height: 48, // Literal Figma height
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 16,
    padding: 0,
    gap: 8,
  },
  logoutText: {
    width: 51, // Literal Figma width
    height: 23, // Literal Figma height
    fontFamily: 'Inter_600SemiBold', // Ensure this font is loaded correctly
    fontWeight: '600',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#EF4444',
  },
  deleteButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    height: 48,
    borderRadius: 16,
  },
  deleteText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#A0AABE',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  bottomSpacer: {
    height: 16,
  },
});