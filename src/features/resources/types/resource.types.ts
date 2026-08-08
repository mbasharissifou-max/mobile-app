export type ResourceCategory =
  | 'schools'
  | 'hospitals'
  | 'hotels'
  | 'childcare'
  | 'storage'
  | 'emergency';

export interface Resource {
  id: string;
  name: string;
  category: ResourceCategory;
  address: string;
  phone: string;
  website?: string;
  hours: string;
  distance: number;
  lat: number;
  lng: number;
  description: string;
}

export interface CategoryTab {
  id: ResourceCategory;
  label: string;
  emoji: string;
  color: string;
}