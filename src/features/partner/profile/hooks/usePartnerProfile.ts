import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';

import { PROFILE_STATS, MENU_ITEMS } from '../constants/profileData';
import { MOCK_PARTNER_USER } from '../../home/constants/partnerData';

export function usePartnerProfile() {
  const router = useRouter();
  const { logout } = useAuth();
  const toast = useToast();

  const handleSignOut = useCallback(async () => {
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch {
      toast.error('Failed to sign out');
    }
  }, [logout, router, toast]);

  return {
    user: MOCK_PARTNER_USER,
    stats: PROFILE_STATS,
    menuItems: MENU_ITEMS,
    handleSignOut,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}