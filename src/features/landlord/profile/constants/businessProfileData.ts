// src/features/landlord/profile/constants/businessProfileData.ts

import type { BusinessProfileData } from '../types/business-profile.types';

export const BUSINESS_PROFILE_DATA: BusinessProfileData = {
  companyName: 'Mitchell Properties LLC',

  isVerified: true,

  rating: 4.9,

  reviewCount: 38,

  /*
   * Replace these with your final local/Figma assets
   * when you have them.
   */
  coverImage:
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=85',

  profileImage:
    'https://randomuser.me/api/portraits/men/32.jpg',

  stats: {
    properties: 3,
    completedRentals: 47,
    reviews: 38,
    rating: 4.9,
  },

  information: {
    email: 'info@mitchellproperties.com',

    phone: '+1 (210) 555-0192',

    website: 'mitchellproperties.com',

    address:
      '1500 Broadway, San Antonio, TX 78201',

    licenseNumber:
      'TX-RE-2019-04821',

    experience:
      '8 years in real estate',
  },

  about:
    'Mitchell Properties LLC specializes in premium housing solutions for military families. With 8 years of experience, we understand the unique needs of service members and their families, offering flexible leasing, military discounts, and fast relocation support.',
};