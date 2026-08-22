// src/features/landlord/profile/constants/profileData.ts

import type { LandlordProfileStats, SettingsSectionData } from '../types/profile.types';

export const PROFILE_STATS: LandlordProfileStats = {
  totalListings: 3,
  completedRentals: 47,
  rating: 4.9,
  reviews: 38,
};

export const SECURITY_SECTION: SettingsSectionData = {
  title: 'Security',
  items: [
    {
      id: 'change-password',
      icon: 'lock-closed-outline',
      label: 'Change Password',
      subtitle: 'Update your password',
      route: '/(landlord)/profile/settings/security',
    },
  ],
};

export const SUPPORT_SECTION: SettingsSectionData = {
  title: 'Support',
  items: [
    {
      id: 'help-center',
      icon: 'help-circle-outline',
      label: 'Help Center',
      route: '/(landlord)/profile/settings/help-center',
    },
    {
      id: 'terms',
      icon: 'document-text-outline',
      label: 'Terms & Conditions',
      route: '/(landlord)/profile/settings/terms',
    },
    {
      id: 'privacy',
      icon: 'shield-outline',
      label: 'Privacy Policy',
      route: '/(landlord)/profile/settings/privacy',
    },
    {
      id: 'about',
      icon: 'information-circle-outline',
      label: 'About HouseOps',
      route: '/(landlord)/profile/settings/about',
    },
  ],
};