import { LandlordNotification } from '../types/notification.types';
import { colors } from '../../../../shared/theme';

export const MOCK_LANDLORD_NOTIFICATIONS: LandlordNotification[] = [
  { id: 'n1', title: 'New Inquiry', description: 'Sgt. Marcus Williams inquired about Lakewood Family Home', timestamp: '2 hours ago', isRead: false, type: 'inquiry' },
  { id: 'n2', title: 'Property Approved', description: 'Sunset Ridge Apartments has been approved and published', timestamp: '4 hours ago', isRead: false, type: 'property' },
  { id: 'n3', title: 'Verification Update', description: 'Your business verification is under review', timestamp: '1 day ago', isRead: true, type: 'verification' },
  { id: 'n4', title: 'Payment Received', description: 'Monthly rent payment of $1,850 received for Unit 3B', timestamp: '2 days ago', isRead: true, type: 'payment' },
  { id: 'n5', title: 'New Message', description: 'Cpl. Sarah Chen sent you a message', timestamp: '3 days ago', isRead: true, type: 'message' },
];