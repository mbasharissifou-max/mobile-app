export interface Property {
  id: string;
  name: string;
  images: string[];
  price: number;
  priceDisplay: string;
  location: string;
  baseDistance: number;
  beds: number;
  baths: number;
  sqft: number;
  verified: boolean;
  petFriendly: boolean;
  furnished: boolean;
  availableFrom: string;
  isSaved: boolean;
}

export type PropertyFilter = 'all' | 'verified' | 'pet_friendly' | 'furnished' | 'available';

export interface FilterChip {
  id: PropertyFilter;
  label: string;
}