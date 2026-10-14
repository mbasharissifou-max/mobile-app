// src/features/military/properties/types/property.types.ts

export interface PropertyLandlord {
  id?: string;
  phone?: string;
  name: string;
  title?: string;
  avatarUri?: string;
  isVerified: boolean;
  rating: number;
  responseTime: string; // e.g. "Responds < 1 hour"
}

export interface PropertyFeature {
  icon: string;
  iconFamily: 'ion' | 'mc';
  label: string;
  value: string;
}

export interface CostLineItem {
  icon: string;
  iconFamily: 'ion' | 'mc';
  label: string;
  amount: number;
  included?: boolean; // shows green "Included" badge + $0
}

export interface PropertyCostBreakdown {
  baseRent: number;
  lineItems: CostLineItem[];
  estimatedTotal: number;
}

export interface NearbyResource {
  emoji: string;
  name: string;
  type: string;
  distanceMi: number;
  rating: number;
  lat?: number;
  lng?: number;
}

export interface MilitaryReview {
  id: string;
  name: string;
  avatarUri?: string;
  date: string;
  rating: number; // 1-5
  text: string;
}

export interface Property {
  id: string;
  name: string;
  images: string[];
  price: number;
  priceDisplay: string;
  location: string;
  baseDistance: number;
  baseName: string;
  beds: number;
  baths: number;
  sqft: number;
  verified: boolean;
  petFriendly: boolean;
  furnished: boolean;
  availableFrom: string;
  leaseMonths: number;
  propertyType: string;
  isSaved: boolean;

  // Detail-screen fields (optional so list cards still work)
  description?: string;
  landlord?: PropertyLandlord;
  features?: PropertyFeature[];
  costBreakdown?: PropertyCostBreakdown;
  nearbyResources?: NearbyResource[];
  /** Listing coordinates (detail screen only). */
  lat?: number | null;
  lng?: number | null;
  militaryReviews?: MilitaryReview[];
}

export type PropertyFilter = 'all' | 'verified' | 'pet_friendly' | 'furnished' | 'available';

export interface FilterChip {
  id: PropertyFilter;
  label: string;
}