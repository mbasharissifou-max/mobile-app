import { PROFILE_STATS, MENU_ITEMS } from '../constants/profileData';
import { MOCK_LANDLORD_USER } from '../../home/constants/landlordData';

export function useLandlordProfile() {
  const handleSignOut = () => {
    // Logout logic would go here
  };

  return {
    user: MOCK_LANDLORD_USER,
    stats: PROFILE_STATS,
    menuItems: MENU_ITEMS,
    handleSignOut,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}