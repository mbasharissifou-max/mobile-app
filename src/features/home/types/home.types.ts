import { Ionicons } from '@expo/vector-icons';

export type IoniconName = keyof typeof Ionicons.glyphMap;

export interface QuickAction {
  id: string;
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  isYellow?: boolean;
  route?: string;
}

export interface Property {
  id: string;
  name: string;
  image?: string;
  price: string;
  location: string;
  beds: string;
  baths: string;
  distance: string;
  verified?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  message: string;
  time: string;
  initials?: string;
  avatar?: string;
  unreadCount?: number;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  dotColor: string;
  textColor: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}