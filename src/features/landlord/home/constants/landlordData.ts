import { LandlordStats, ActivityItem, LandlordUser, LandlordMessage, QuickAction } from '../types/landlord.types';
import { colors } from '../../../../shared/theme';

export const MOCK_LANDLORD_USER: LandlordUser = {
  id: 'landlord-1',
  name: 'John',
  companyName: 'Mitchell Properties LLC',
  email: 'john@mitchellproperties.com',
  isVerified: true,
};

export const MOCK_STATS: LandlordStats = {
  totalListings: 3,
  occupiedCount: 2,
  vacantCount: 1,
  pendingCount: 0,
  monthlyRevenue: 5450,
  revenueChange: 12.4,
};

export const MOCK_ACTIVITY: ActivityItem[] = [
  { id: 'act-1', type: 'property_approved', title: 'Sunset Ridge Apartments', subtitle: 'Listing approved and published', timestamp: '2h ago', iconColor: colors.success },
  { id: 'act-2', type: 'new_inquiry', title: 'Sgt. Marcus Williams', subtitle: 'New inquiry on Lakewood Family Home', timestamp: '4h ago', iconColor: colors.info },
  { id: 'act-3', type: 'property_viewed', title: 'Harbor View Studio', subtitle: '12 new views today', timestamp: '5h ago', iconColor: colors.primaryLight },
  { id: 'act-4', type: 'verification_done', title: 'Identity Verified', subtitle: 'Your identity has been confirmed', timestamp: '1d ago', iconColor: colors.success },
  { id: 'act-5', type: 'new_message', title: 'Cpl. Sarah Chen', subtitle: 'Sent you a message about Unit 3B', timestamp: '2d ago', iconColor: colors.accent },
];

export const MOCK_RECENT_MESSAGES: LandlordMessage[] = [
  { id: 'msg-1', sender: 'Sgt. Marcus Williams', preview: "Hello! I'm relocating from Fort Hood with my family...", time: '2h ago', initials: 'MW', unreadCount: 2 },
  { id: 'msg-2', sender: 'Cpl. Sarah Chen', preview: "We're a military family with one child, relocating...", time: '5h ago', initials: 'SC' },
];

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: '1',
    title: 'Add Property',
    icon: 'add-outline',
    gradient: [colors.primary, colors.primary],
    route: '/(landlord)/properties/add-property',
  },
  {
    id: '2',
    title: 'Analytics',
    icon: 'analytics',
    gradient: [colors.success, colors.success],
    route: '/(landlord)/analytics',
  },
  {
    id: '3',
    title: 'Inquiries',
     icon: 'chatbubble-outline',
    gradient: ['#0891B2', '#0891B2'],
    route: '/(landlord)/inquiries',
  },
];