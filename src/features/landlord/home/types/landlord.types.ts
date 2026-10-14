import { Ionicons } from '@expo/vector-icons';
export type IoniconName = keyof typeof Ionicons.glyphMap;

export interface LandlordStats {
  totalListings: number;
  occupiedCount: number;
  vacantCount: number;
  pendingCount: number;
  monthlyRevenue: number;
  revenueChange: number;
}

export interface ActivityItem {
  id: string;
  type: 'property_approved' | 'new_inquiry' | 'property_viewed' | 'verification_done' | 'new_message';
  title: string;
  subtitle: string;
  timestamp: string;
  iconColor: string;
  isRead?: boolean;
  /** Screen holding the source of this activity (null = not clickable). */
  route?: string | null;
}

export interface LandlordUser {
  id: string;
  name: string;
  companyName: string;
  email: string;
  isVerified: boolean;
  avatarUrl?: string;
}

export interface LandlordMessage {
  id: string;
  sender: string;
  preview: string;
  time: string;
  initials: string;
  unreadCount?: number;
  avatarUrl?: string;
  isOnline?: boolean;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  route: string;
}