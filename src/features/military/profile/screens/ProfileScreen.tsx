import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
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

  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
             {/* Top nav bar */}
      <View style={styles.navbar}>
        <View style={styles.navbarPlaceholder} />
        <Text style={styles.navbarTitle}>Profile</Text>
        <View style={styles.navbarPlaceholder} />
      </View>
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
            onPress={() => setShowSignOutConfirm(true)}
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
          handleSignOut();
        }}
      />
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
    marginTop: 56,
    height: 61,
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
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 40,
    gap: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 355,
    height: 48,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 16,
    padding: 0,
    gap: 8,
  },
  logoutText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#EF4444',
  },
  bottomSpacer: {
    height: 20,
  },
});