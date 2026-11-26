// src/features/landlord/properties/types/property.types.ts

/**
 * Matches the Figma tab bar exactly:
 * All | Available | Occupied | Pending | Draft | Rejected
 */
export type PropertyStatus =
  | 'all'
  | 'available'
  | 'occupied'
  | 'pending'
  | 'draft'
  | 'rejected';

export interface LandlordProperty {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  priceDisplay: string;
  sqft: number;
  beds: number;
  baths: number;
  status: PropertyStatus;
  /** 'verified' shown as green shield badge on card image */
  isVerified: boolean;
  viewCount: number;
  inquiryCount: number;
  images: string[];
  amenities: string[];
  availableFrom: string;
  createdAt: string;
  rejectionReason?: string;
}
export interface AddPropertyForm {
  title: string;
  description: string;
  propertyType: 'house' | 'apartment' | 'townhouse' | 'studio';
  address: string;
  city: string;
  state: string;
  zip: string;
  price: string;
  deposit: string;
  sqft: string;
  beds: string;
  baths: string;
  leaseDuration: string;
  availableFrom: string;
  amenities: string[];
  utilities: string[];
  electricityProvider: string;
  gasProvider: string;
  waterProvider: string;
  internetProvider: string;
  trashProvider: string;
  hoaProvider: string;
  images: string[];
  documents: Partial<Record<'lease' | 'ownership' | 'other', { uri: string; name: string }>>;
  militaryDiscount: boolean;
  militaryDiscountPercent: string;
}

/** Shape returned by useMyProperties */
export interface UseMyPropertiesReturn {
  properties: LandlordProperty[];
  filteredProperties: LandlordProperty[];
  activeTab: PropertyStatus;
  loading: boolean;
  error: string | null;
  handleTabChange: (tab: PropertyStatus) => void;
  /** Resolve on success, reject with the API error on failure. */
  handleDelete: (id: string) => Promise<void>;
  handleDuplicate: (id: string) => Promise<void>;
  handleShare: (id: string) => Promise<void>;
  handleSetOccupied: (id: string, occupied: boolean) => Promise<void>;
  refetch: () => void;
}