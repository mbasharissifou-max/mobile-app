import { Ionicons } from '@expo/vector-icons';

export type UserRole = 'military_family' | 'landlord' | 'base_partner';

export interface Role {
  id: UserRole;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
}