export type UtilityCategory =
  | 'electricity'
  | 'water'
  | 'gas'
  | 'internet'
  | 'trash'
  | 'hoa';

export type UtilityConnectionStatus =
  | 'connected'
  | 'pending'
  | 'not_connected';

/*
|--------------------------------------------------------------------------
| Existing provider types
|--------------------------------------------------------------------------
| Keep these because ProvidersScreen / ProviderCard / useProviders use them.
*/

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

/*
|--------------------------------------------------------------------------
| Existing category type
|--------------------------------------------------------------------------
| Kept for compatibility with any older code.
*/

export interface CategoryInfo {
  id: UtilityCategory;
  name: string;
  icon: string;
  gradient: string;
  status: UtilityConnectionStatus;
  providerCount: number;
}

/*
|--------------------------------------------------------------------------
| Utilities Home / Figma types
|--------------------------------------------------------------------------
*/

export interface UtilityHomeCategory {
  id: UtilityCategory;
  name: string;
  emoji: string;
  description: string;
  priceRange: string;

  status?: 'connected' | 'pending';
  statusLabel?: string;
}

export interface UtilityCurrentProperty {
  propertyName: string;
  addressLine1: string;
  addressLine2: string;
  moveInDate: string;
  moveInRelative: string;
  statusLabel: string;
}

export type HelpfulInformationIcon =
  | 'time'
  | 'military'
  | 'dollar';

export interface HelpfulInformationItem {
  id: string;
  icon: HelpfulInformationIcon;
  label: string;
  value: string;
  valueType?: 'default' | 'success';
}

export interface RecentUtilityConnection {
  id: string;

  initials: string;

  name: string;

  subtitle: string;

  category: UtilityCategory;

  status:
    | 'connected'
    | 'pending';

  statusLabel: string;
}