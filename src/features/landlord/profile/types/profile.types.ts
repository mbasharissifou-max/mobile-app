// src/features/landlord/profile/types/profile.types.ts

export interface LandlordProfileStats {
  totalListings: number;
  completedRentals: number;
  rating: number;
  reviews: number;
}

export interface SettingsItem {
  id: string;
  icon: string;
  label: string;
  subtitle?: string;
  route?: string;
  onPress?: () => void;
}

export interface SettingsSectionData {
  title: string;
  items: SettingsItem[];
}

// kept for backward compat
export interface LandlordMenuItem {
  id: string;
  icon: string;
  label: string;
  iconBg: string;
  route?: string;
  onPress?: () => void;
}