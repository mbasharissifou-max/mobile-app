import type { MenuSectionData } from '../types/profile.types';

export const MENU_SECTIONS: MenuSectionData[] = [
  {
    title: 'Account',
    items: [
      {
        id: 'edit-profile',
        icon: 'person-outline',
        label: 'Edit Profile',
        iconBg: '#3B82F6',
        route: '/(military)/profile/edit',
      },
      {
        id: 'membership',
        icon: 'card-outline',
        label: 'Membership',
        iconBg: '#8B5CF6',
      },
      {
        id: 'security',
        icon: 'shield-checkmark-outline',
        label: 'Security',
        iconBg: '#22C55E',
        route: '/(military)/settings/security',
      },
    ],
  },
  {
    title: 'Support',
    items: [
      {
        id: 'help-center',
        icon: 'help-circle-outline',
        label: 'Help Center',
        iconBg: '#F59E0B',
        route: '/(military)/settings/help-center',
      },
      {
        id: 'faq',
        icon: 'chatbubble-ellipses-outline',
        label: 'FAQ',
        iconBg: '#06B6D4',
        route: '/(military)/settings/faq',
      },
      {
        id: 'about',
        icon: 'information-circle-outline',
        label: 'About HouseOps',
        iconBg: '#6366F1',
        route: '/(military)/settings/about',
      },
    ],
  },
  {
    title: 'Legal',
    items: [
      {
        id: 'terms',
        icon: 'document-text-outline',
        label: 'Terms of Service',
        iconBg: '#64748B',
        route: '/(military)/settings/terms',
      },
      {
        id: 'privacy',
        icon: 'lock-closed-outline',
        label: 'Privacy Policy',
        iconBg: '#64748B',
        route: '/(military)/settings/privacy',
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