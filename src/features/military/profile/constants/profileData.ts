import type { MenuSectionData } from '../types/profile.types';

export const ACCOUNT_SECTIONS: MenuSectionData[] = [
  {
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
        id: 'saved-properties',
        icon: 'bookmark-outline',
        label: 'Saved Properties',
        iconBg: '#FFFBEB',
        iconColor: '#FE9A00',
        route: '/(military)/profile/saved-properties',
      },
      {
        id: 'moving-checklist',
        icon: 'checkmark-circle-outline',
        label: 'Moving Checklist',
        iconBg: '#F0FDFA',
        iconColor: '#009689',
        route: '/(military)/profile/checklist',
        badge: 24,
      },
      {
        id: 'membership',
        icon: 'card-outline',
        label: 'Membership',
        iconBg: '#FDFAF0',
        iconColor: '#BFA92A',
        route: '/(military)/profile/membership',
      },
    ],
  },
];

export const GENERAL_SECTIONS: MenuSectionData[] = [
  {
    title: 'General',
    items: [
      {
        id: 'help-center',
        icon: 'help-circle-outline',
        label: 'Help Center',
        iconBg: '#FAF5FF',
        iconColor: '#9810FA',
        route: '/(military)/settings/help-center',
      },
      {
        id: 'faq',
        icon: 'book-outline',
        label: 'FAQ',
        iconBg: '#F0F9FF',
        iconColor: '#0084D1',
        route: '/(military)/settings/faq',
      },
      {
        id: 'about',
        icon: 'information-circle-outline',
        label: 'About HouseOps',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/settings/about',
      },
      {
        id: 'terms',
        icon: 'list-outline',
        label: 'Terms & Conditions',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/settings/terms',
      },
      {
        id: 'privacy',
        icon: 'shield-outline',
        label: 'Privacy Policy',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/settings/privacy',
      },
    ],
  },
];

export const SECURITY_SECTIONS: MenuSectionData[] = [
  {
    title: 'Security',
    items: [
      {
        id: 'change-password',
        icon: 'lock-closed-outline',
        label: 'Change Password',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/settings/security',
      },
    ],
  },
];

export const MILITARY_BRANCHES = [
  'Army',
  'Navy',
  'Air Force',
  'Marines',
  'Coast Guard',
  'Space Force',
];

export const RELATIONSHIP_OPTIONS = [
  'Spouse',
  'Parent',
  'Sibling',
  'Friend',
  'Other',
];