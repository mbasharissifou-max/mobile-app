import type { MenuSectionData } from '../types/profile.types';

export const ACCOUNT_SECTIONS: MenuSectionData[] = [
  {
    title: 'Account',
    items: [
      {
        id: 'saved-properties',
        icon: 'bookmark-outline',
        label: 'Saved Properties',
        iconBg: '#FFFBEB',
        iconColor: '#FE9A00',
        route: '/(military)/profile/saved-properties',
      },
      {
        id: 'my-applications',
        icon: 'document-text-outline',
        label: 'My Applications',
        iconBg: '#EFF6FF',
        iconColor: '#2563EB',
        route: '/(military)/properties/applications',
      },
      {
        id: 'my-bookings',
        icon: 'receipt-outline',
        label: 'My Bookings',
        iconBg: '#ECFDF5',
        iconColor: '#059669',
        route: '/(military)/services/bookings',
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
        route: '/(military)/profile/settings/help-center',
      },
      {
        id: 'faq',
        icon: 'book-outline',
        label: 'FAQ',
        iconBg: '#F0F9FF',
        iconColor: '#0084D1',
        route: '/(military)/profile/settings/faq',
      },
      {
        id: 'about',
        icon: 'information-circle-outline',
        label: 'About HouseOps',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/profile/settings/about',
      },
      {
        id: 'terms',
        icon: 'list-outline',
        label: 'Terms & Conditions',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/profile/settings/terms',
      },
      {
        id: 'privacy',
        icon: 'shield-outline',
        label: 'Privacy Policy',
        iconBg: '#F1F5F9',
        iconColor: '#45556C',
        route: '/(military)/profile/settings/privacy',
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