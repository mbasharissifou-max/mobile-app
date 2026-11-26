import { Ionicons } from '@expo/vector-icons';

export type UserRole = 'military_family' | 'landlord' | 'service_provider';

export interface Role {
  id: UserRole;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
}