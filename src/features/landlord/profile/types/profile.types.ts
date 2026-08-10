export interface LandlordProfileStats {
  totalListings: number;
  completedRentals: number;
  rating: number;
  reviews: number;
}

export interface LandlordMenuItem {
  id: string;
  icon: string;
  label: string;
  iconBg: string;
  route?: string;
  onPress?: () => void;
}