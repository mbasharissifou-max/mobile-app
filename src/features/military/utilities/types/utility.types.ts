export type UtilityCategory = 'electricity' | 'water' | 'gas' | 'internet';

export interface Provider {
  id: string;
  name: string;
  category: UtilityCategory;
  rating: number;
  reviewCount: number;
  priceRange: string;
  coverageArea: string;
  isConnected: boolean;
}

export interface CategoryInfo {
  id: UtilityCategory;
  name: string;
  icon: string;
  gradient: string;
  status: 'connected' | 'not_connected' | 'pending';
  providerCount: number;
}