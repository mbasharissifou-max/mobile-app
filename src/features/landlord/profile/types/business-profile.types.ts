// src/features/landlord/profile/types/business-profile.types.ts

export interface BusinessProfileStats {
  properties: number;
  completedRentals: number;
  reviews: number;
  rating: number;
}

export interface BusinessInformation {
  email: string;
  phone: string;
  website: string;
  address: string;
  licenseNumber: string;
  experience: string;
}

export interface BusinessProfileData {
  companyName: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;

  coverImage: string;
  profileImage: string;

  stats: BusinessProfileStats;
  information: BusinessInformation;

  about: string;
}

/** Editable business fields (email is the sign-in and stays read-only). */
export interface BusinessEditForm {
  companyName: string;
  phone: string;
  website: string;
  address: string;
  licenseNumber: string;
  yearsExperience: string;
  about: string;
}
