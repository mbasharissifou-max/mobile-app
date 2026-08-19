// src/features/partner/resources/types/resource.types.ts

export interface PartnerResource {
  id: string;
  title: string;
  category: string;
  description: string;
  contactEmail: string;
  phone: string;
  address: string;
  website: string;
  url: string;
  isPublished: boolean;
  isVerified: boolean;
  viewCount: number;
  createdAt: string;
}