import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';

import { PROFILE_STATS, MENU_ITEMS } from '../constants/profileData';
import { MOCK_LANDLORD_USER } from '../../home/constants/landlordData';

export function useLandlordProfile() {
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
    user: MOCK_LANDLORD_USER,
    stats: PROFILE_STATS,
    menuItems: MENU_ITEMS,
    handleSignOut,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}