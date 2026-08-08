import type { LandlordStats, ActivityItem, LandlordUser } from '../types/landlord.types';

export const MOCK_STATS: LandlordStats = {
  totalListings: 3,
  occupiedCount: 2,
  vacantCount: 1,
  monthlyRevenue: 5450,
  revenueChange: 12.4,
};

export const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'property_approved',
    title: 'Sunset Ridge Apartments',
    subtitle: 'Listing approved and published',
    timestamp: '2h ago',
    iconColor: '#22C55E',
  },
  {
    id: 'act-2',
    type: 'new_inquiry',
    title: 'Sgt. Marcus Williams',
    subtitle: 'New inquiry on Lakewood Family Home',
    timestamp: '4h ago',
    iconColor: '#3B82F6',
  },
  {
    id: 'act-3',
    type: 'property_viewed',
    title: 'Harbor View Studio',
    subtitle: '32 views this week',
    timestamp: '6h ago',
    iconColor: '#8B5CF6',
  },
  {
    id: 'act-4',
    type: 'verification_done',
    title: 'Identity Verification',
    subtitle: 'Your identity has been verified',
    timestamp: '1d ago',
    iconColor: '#22C55E',
  },
  {
    id: 'act-5',
    type: 'new_message',
    title: 'Cpl. Sarah Chen',
    subtitle: 'Sent you a message',
    timestamp: '1d ago',
    iconColor: '#F59E0B',
  },
];

export const MOCK_LANDLORD_USER: LandlordUser = {
  id: 'landlord-1',
  name: 'John Mitchell',
  companyName: 'Mitchell Properties LLC',
  email: 'john@mitchellproperties.com',
  phone: '+1 (210) 555-0192',
  isVerified: true,
  verificationProgress: 75,
};