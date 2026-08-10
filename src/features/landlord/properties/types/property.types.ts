export type PropertyStatus = 'active' | 'draft' | 'rejected';

export interface LandlordProperty {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  price: number;
  priceDisplay: string;
  sqft: number;
  beds: number;
  baths: number;
  status: PropertyStatus;
  viewCount: number;
  inquiryCount: number;
  images: string[];
  rejectionReason?: string;
  amenities: string[];
  availableFrom: string;
  createdAt: string;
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
  leaseDuration: string;
  availableFrom: string;
  amenities: string[];
  utilities: string[];
  electricityProvider: string;
  gasProvider: string;
  internetProvider: string;
  images: string[];
  militaryDiscount: boolean;
  militaryDiscountPercent: string;
}