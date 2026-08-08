export interface LandlordStats {
  totalListings: number;
  occupiedCount: number;
  vacantCount: number;
  monthlyRevenue: number;
  revenueChange: number;
}

export interface ActivityItem {
  id: string;
  type: 'property_approved' | 'new_inquiry' | 'property_viewed' | 'verification_done' | 'new_message';
  title: string;
  subtitle: string;
  timestamp: string;
  iconColor: string;
}

export interface LandlordUser {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  isVerified: boolean;
  verificationProgress: number;
}