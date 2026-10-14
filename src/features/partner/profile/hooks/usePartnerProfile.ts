import { useCallback, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { MENU_ITEMS } from '../constants/profileData';
import type { PartnerProfileStats } from '../types/profile.types';
import type { PartnerUser } from '../../home/types/partner.types';
import { usePartnerOverview } from '../../home/hooks/usePartnerOverview';

export function usePartnerProfile() {
  const router = useRouter();
  const { logout } = useAuth();
  const toast = useToast();
  const overview = usePartnerOverview();

  const handleSignOut = useCallback(async () => {
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch {
      toast.error('Failed to sign out');
    }
  }, [logout, router, toast]);

  const user = useMemo<PartnerUser>(
    () => ({
      id: overview.userId,
      name: overview.name,
      rank: overview.rank,
      baseName: overview.baseName,
      email: overview.email,
      phone: overview.phone,
      isVerified: overview.isVerified,
    }),
    [overview],
  );

  const stats = useMemo<PartnerProfileStats>(
    () => ({
      familiesServed: overview.familiesServed,
      activeResources: overview.activeResources,
      eventsHosted: overview.eventsHosted,
      rating: 0,
    }),
    [overview],
  );

  return {
    user,
    stats,
    menuItems: MENU_ITEMS,
    handleSignOut,
    loading: false,
    error: null as string | null,
    refetch: overview.refetch,
  };
}