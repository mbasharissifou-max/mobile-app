// src/features/landlord/properties/constants/propertyData.ts

import type { LandlordProperty, PropertyStatus } from '../types/property.types';

// ---------------------------------------------------------------------------
// Status tab bar — matches Figma order: All | Available | Occupied | Pending | Draft | Rejected
// ---------------------------------------------------------------------------
export const STATUS_TABS: { id: PropertyStatus; label: string }[] = [
  { id: 'all',       label: 'All' },
  { id: 'available', label: 'Available' },
  { id: 'occupied',  label: 'Occupied' },
  { id: 'pending',   label: 'Pending' },
  { id: 'draft',     label: 'Draft' },
  { id: 'rejected',  label: 'Rejected' },
];

// ---------------------------------------------------------------------------
// Empty-state copy per tab
// ---------------------------------------------------------------------------
export const EMPTY_MESSAGES: Record<PropertyStatus, string> = {
  all:       'No properties yet. Tap "Add Property" to list your first one.',
  available: 'No available listings right now.',
  occupied:  'No occupied properties.',
  pending:   'No pending listings.',
  draft:     'No drafts saved.',
  rejected:  'No rejected listings.',
};

// ---------------------------------------------------------------------------
// Mock data — three cards that match the Figma screens exactly
// Card 1: Sunset Ridge Apartments  → occupied  / verified
// Card 2: Lakewood Family Home     → available / verified
// Card 3: Harbor View Studio       → pending   / NOT verified
// ---------------------------------------------------------------------------
export const MOCK_LANDLORD_PROPERTIES: LandlordProperty[] = [
  {
    id:           'prop-1',
    title:        'Sunset Ridge Apartments',
    address:      '1247 Elmwood Ave',
    city:         'San Antonio',
    state:        'TX',
    zip:          '78201',
    price:        1850,
    priceDisplay: '$1,850/mo',
    sqft:         1420,
    beds:         3,
    baths:        2,
    status:       'occupied',
    isVerified:   true,
    viewCount:    342,
    inquiryCount: 18,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700&q=80',
    ],
    amenities:     ['A/C', 'Parking', 'Laundry In-Unit', 'Pet Friendly'],
    availableFrom: 'Aug 1, 2025',
    createdAt:     '2024-01-15',
  },
  {
    id:           'prop-2',
    title:        'Lakewood Family Home',
    address:      '892 Maple Court',
    city:         'Fayetteville',
    state:        'NC',
    zip:          '28301',
    price:        2400,
    priceDisplay: '$2,400/mo',
    sqft:         2100,
    beds:         4,
    baths:        3,
    status:       'available',
    isVerified:   true,
    viewCount:    218,
    inquiryCount: 11,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=80',
    ],
    amenities:     ['A/C', 'Parking', 'Pool', 'Garage'],
    availableFrom: 'Jul 15, 2025',
    createdAt:     '2024-02-01',
  },
  {
    id:           'prop-3',
    title:        'Harbor View Studio',
    address:      '56 Ocean Blvd',
    city:         'Virginia Beach',
    state:        'VA',
    zip:          '23451',
    price:        1200,
    priceDisplay: '$1,200/mo',
    sqft:         650,
    beds:         1,
    baths:        1,
    status:       'pending',
    isVerified:   false,
    viewCount:    89,
    inquiryCount: 4,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80',
    ],
    amenities:     ['A/C', 'Furnished'],
    availableFrom: 'Sep 1, 2025',
    createdAt:     '2024-03-10',
  },
];

// ---------------------------------------------------------------------------
// Add-property wizard options
// ---------------------------------------------------------------------------
export const AMENITY_OPTIONS = [
  'A/C', 'Parking', 'Laundry In-Unit', 'Laundry On-Site', 'Pool',
  'Gym', 'Pet Friendly', 'Furnished', 'Dishwasher', 'Balcony', 'Storage', 'Garage',
];

export const UTILITY_OPTIONS = [
  'Electricity', 'Gas', 'Water', 'Internet', 'Trash', 'HOA',
];
