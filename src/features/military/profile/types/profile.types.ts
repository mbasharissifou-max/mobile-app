export interface ProfileStats {
  propertiesSaved: number;
  completedMoves: number;
  activeChecklist: number;
}

export interface MenuItem {
  id: string;
  icon: string;
  label: string;
  iconBg: string;
  iconColor: string;
  route?: string;
  badge?: number;
  onPress?: () => void;
}

export interface MenuSectionData {
  title: string;
  items: MenuItem[];
}

export interface EditProfileForm {
  fullName: string;
  email: string;
  phone: string;
  branch: string;
  rank: string;
  dutyStation: string;
  bio: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
}