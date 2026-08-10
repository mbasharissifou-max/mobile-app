import { LandlordProperty, PropertyStatus } from '../types/property.types';

export const MOCK_LANDLORD_PROPERTIES: LandlordProperty[] = [
  {
    id: 'prop-1',
    title: 'Sunset Ridge Apartments',
    address: '1247 Elmwood Ave',
    city: 'San Antonio',
    state: 'TX',
    price: 1850,
    priceDisplay: '$1,850/mo',
    sqft: 1420,
    beds: 3,
    baths: 2,
    status: 'active',
    viewCount: 342,
    inquiryCount: 18,
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80'],
    amenities: ['A/C', 'Parking', 'Laundry In-Unit', 'Pet Friendly'],
    availableFrom: 'Aug 1, 2025',
    createdAt: '2024-01-15',
  },
  {
    id: 'prop-2',
    title: 'Lakewood Family Home',
    address: '892 Maple Court',
    city: 'Fayetteville',
    state: 'NC',
    price: 2100,
    priceDisplay: '$2,100/mo',
    sqft: 2100,
    beds: 4,
    baths: 2,
    status: 'active',
    viewCount: 218,
    inquiryCount: 11,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80'],
    amenities: ['A/C', 'Parking', 'Pool', 'Garage'],
    availableFrom: 'Jul 15, 2025',
    createdAt: '2024-02-01',
  },
  {
    id: 'prop-3',
    title: 'Harbor View Studio',
    address: '56 Ocean Blvd',
    city: 'Virginia Beach',
    state: 'VA',
    price: 1200,
    priceDisplay: '$1,200/mo',
    sqft: 650,
    beds: 1,
    baths: 1,
    status: 'draft',
    viewCount: 89,
    inquiryCount: 4,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80'],
    amenities: ['A/C', 'Furnished'],
    availableFrom: 'Sep 1, 2025',
    createdAt: '2024-03-10',
  },
];

export const AMENITY_OPTIONS = [
  'A/C', 'Parking', 'Laundry In-Unit', 'Laundry On-Site', 'Pool',
  'Gym', 'Pet Friendly', 'Furnished', 'Dishwasher', 'Balcony', 'Storage', 'Garage',
];

export const UTILITY_OPTIONS = [
  'Electricity', 'Gas', 'Water', 'Internet', 'Trash', 'HOA',
];

export const STATUS_TABS: { id: PropertyStatus; label: string }[] = [
  { id: 'active', label: 'Active' },
  { id: 'draft', label: 'Draft' },
  { id: 'rejected', label: 'Rejected' },
];