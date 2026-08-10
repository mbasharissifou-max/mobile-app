import { PROFILE_STATS, MENU_ITEMS } from '../constants/profileData';
import { MOCK_PARTNER_USER } from '../../home/constants/partnerData';
export function usePartnerProfile() {
  const handleSignOut = () => {};
  return { user: MOCK_PARTNER_USER, stats: PROFILE_STATS, menuItems: MENU_ITEMS, handleSignOut, loading: false, error: null as string | null, refetch: () => {} };
}
