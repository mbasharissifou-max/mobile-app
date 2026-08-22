import { PartnerProfileStats, PartnerMenuItem } from '../types/profile.types';
import { colors } from '../../../../shared/theme';
export const PROFILE_STATS: PartnerProfileStats = { familiesServed: 1247, activeResources: 48, eventsHosted: 26, rating: 4.8 };
export const MENU_ITEMS: PartnerMenuItem[][] = [
  [{ id: 'installation', icon: 'business-outline', label: 'Installation Info', iconBg: colors.primaryLight, route: '/(partner)/installation' }, { id: 'jobs', icon: 'briefcase-outline', label: 'Job Management', iconBg: colors.primaryMedium, route: '/(partner)/jobs' }, { id: 'reports', icon: 'flag-outline', label: 'Reports', iconBg: colors.primaryDark, route: '/(partner)/reports' }],
  [{ id: 'help', icon: 'help-circle-outline', label: 'Help Center', iconBg: colors.info, route: '/(partner)/profile/settings/help-center' }, { id: 'faq', icon: 'chatbubble-outline', label: 'FAQ', iconBg: colors.accent, route: '/(partner)/profile/settings/faq' }, { id: 'about', icon: 'information-circle-outline', label: 'About', iconBg: colors.info, route: '/(partner)/profile/settings/about' }],
  [{ id: 'terms', icon: 'document-text-outline', label: 'Terms', iconBg: colors.textMuted, route: '/(partner)/profile/settings/terms' }, { id: 'privacy', icon: 'shield-outline', label: 'Privacy Policy', iconBg: colors.textMuted, route: '/(partner)/profile/settings/privacy' }, { id: 'security', icon: 'lock-closed-outline', label: 'Security', iconBg: colors.textMuted, route: '/(partner)/profile/settings/security' }],
  [{ id: 'signout', icon: 'log-out-outline', label: 'Sign Out', iconBg: colors.error }],
];