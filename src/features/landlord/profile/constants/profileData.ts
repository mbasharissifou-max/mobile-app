import { LandlordProfileStats, LandlordMenuItem } from '../types/profile.types';
import { colors } from '../../../../shared/theme';

export const PROFILE_STATS: LandlordProfileStats = {
  totalListings: 3,
  completedRentals: 47,
  rating: 4.9,
  reviews: 38,
};

export const MENU_ITEMS: LandlordMenuItem[][] = [
  [
    { id: 'verification', icon: 'shield-checkmark-outline', label: 'Verification', iconBg: colors.primaryLight, route: '/(landlord)/verification' },
    { id: 'business', icon: 'business-outline', label: 'Business Profile', iconBg: colors.primaryMedium },
    { id: 'analytics', icon: 'analytics-outline', label: 'Analytics', iconBg: colors.primaryDark, route: '/(landlord)/analytics' },
  ],
  [
    { id: 'help', icon: 'help-circle-outline', label: 'Help Center', iconBg: colors.info },
    { id: 'faq', icon: 'chatbubble-outline', label: 'FAQ', iconBg: colors.accent },
  ],
  [
    { id: 'terms', icon: 'document-text-outline', label: 'Terms', iconBg: colors.textMuted },
  ],
  [
    { id: 'signout', icon: 'log-out-outline', label: 'Sign Out', iconBg: colors.error },
  ],
];