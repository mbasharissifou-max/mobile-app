import { Ionicons } from '@expo/vector-icons';
export type IoniconName = keyof typeof Ionicons.glyphMap;

export interface PartnerStats {
  familiesServed: number;
  activeResources: number;
  openReports: number;
  publishedJobs: number;
  unreadMessages: number;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
}

export interface ActivityFeedItem {
  id: string;
  description: string;
  timestamp: string;
  dotColor: string;
}

export interface PartnerUser {
  id: string;
  name: string;
  rank: string;
  baseName: string;
  email: string;
  phone: string;
  isVerified: boolean;
}

export interface PartnerMessage {
  id: string;
  initials: string;
  sender: string;
  preview: string;
  time: string;
  isOnline?: boolean;
  unreadCount?: number; // ← add this
}

export interface QuickStat {
  id: string;
  label: string;
  value: number;
  icon: IoniconName;
  isAlert?: boolean;
  route: string;
}