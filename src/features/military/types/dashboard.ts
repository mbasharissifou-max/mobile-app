import { Ionicons } from "@expo/vector-icons";

export interface QuickAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
}

export interface Message {
  id: string;
  sender: string;
  message: string;
  time: string;
  initials: string;
}

export interface Reminder {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  icon: keyof typeof Ionicons.glyphMap;
}