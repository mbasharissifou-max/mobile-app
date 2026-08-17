// src/features/landlord/profile/screens/BusinessProfileScreen.tsx

import React from 'react';

import {
  ScrollView,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { useSafeAreaInsets } from
  'react-native-safe-area-context';

import { ScreenWrapper } from
  '@/shared/components/layout/ScreenWrapper';

import {
  BUSINESS_PROFILE_DATA,
} from '../constants/businessProfileData';

import {
  BusinessProfileHero,
} from '../components/business-profile/BusinessProfileHero';

import {
  BusinessProfileStats,
} from '../components/business-profile/BusinessProfileStats';

import {
  BusinessInformationCard,
} from '../components/business-profile/BusinessInformationCard';

import {
  BusinessAboutCard,
} from '../components/business-profile/BusinessAboutCard';

export default function BusinessProfileScreen() {
  const insets = useSafeAreaInsets();

  const profile = BUSINESS_PROFILE_DATA;

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >

      {/* Background */}
      <LinearGradient
        colors={[
          '#FAFBFC',
          '#F0F6FF',
          '#F5F8FC',
        ]}
        locations={[
          0.0849,
          0.5,
          0.9151,
        ]}
        start={{
          x: 0.15,
          y: 0,
        }}
        end={{
          x: 0.85,
          y: 1,
        }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom:
              insets.bottom + 120,
          },
        ]}
      >

        {/* Hero */}
        <BusinessProfileHero
          profile={profile}
        />

        {/* Stats */}
        <BusinessProfileStats
          stats={profile.stats}
        />

        {/* Business Information */}
        <BusinessInformationCard
          information={profile.information}
        />

        {/* About */}
        <BusinessAboutCard
          text={profile.about}
        />

      </ScrollView>

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
});