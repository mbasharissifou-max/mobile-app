// src/features/landlord/profile/hooks/useLandlordProfile.ts
import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';

import { PROFILE_STATS } from '../constants/profileData';
import { MOCK_LANDLORD_USER } from '../../home/constants/landlordData';

export function useLandlordProfile() {
  const router = useRouter();
  const { logout } = useAuth();
  const toast = useToast();

  const handleSignOut = useCallback(async () => {
    try {
      await logout();
      // AuthGuard (app/_layout.tsx) redirects to Login automatically once
      // isAuthenticated flips to false — no manual navigation here.
    } catch {
      toast.error('Failed to sign out');
    }
  }, [logout, toast]);

  return {
    user: MOCK_LANDLORD_USER,
    stats: PROFILE_STATS,
    handleSignOut,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}