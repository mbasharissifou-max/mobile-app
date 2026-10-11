import { useCallback, useMemo } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import type { LandlordProfileStats } from '../types/profile.types';
import { useGetMeQuery } from '../services/landlordProfileApi';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';

export function useLandlordProfile() {
  const { logout } = useAuth();
  const toast = useToast();
  const { data: me, isLoading, refetch } = useGetMeQuery();
  const { data: props } = useListMyPropertiesQuery();

  const handleSignOut = useCallback(async () => {
    try {
      await logout();
    } catch {
      toast.error('Failed to sign out');
    }
  }, [logout, toast]);

  const user = useMemo(
    () => ({
      id: me?.id ?? '',
      name: me?.name ?? '',
      companyName: me?.landlordProfile?.companyName ?? '',
      email: me?.email ?? '',
      isVerified: Boolean(me?.idVerified),
      avatarUrl: me?.avatarUrl ?? undefined,
    }),
    [me],
  );

  const stats = useMemo<LandlordProfileStats>(
    () => ({
      totalListings: props?.total ?? 0,
      completedRentals: (props?.items ?? []).filter((p) => p.listingStatus === 'occupied').length,
      rating: Number(me?.landlordProfile?.rating) || 0,
      reviews: me?.landlordProfile?.reviewCount ?? 0,
    }),
    [props, me],
  );

  return {
    user,
    stats,
    handleSignOut,
    loading: isLoading,
    error: null as string | null,
    refetch: () => void refetch(),
  };
}
