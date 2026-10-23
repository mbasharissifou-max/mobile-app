import { useCallback, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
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

  const user = useMemo<PartnerUser & { avatarUrl: string; officeAddress: string; workingHours: string }>(
    () => ({
      id: overview.userId,
      name: overview.name,
      rank: overview.rank,
      baseName: overview.baseName,
      email: overview.email,
      phone: overview.phone,
      isVerified: overview.isVerified,
      avatarUrl: overview.avatarUrl,
      officeAddress: overview.officeAddress,
      workingHours: overview.workingHours,
    }),
    [overview],
  );

  const stats = useMemo<PartnerProfileStats>(
    () => ({
      familiesServed: overview.familiesServed,
      activeResources: overview.activeResources,
      eventsHosted: overview.eventsHosted,
      publishedJobs: overview.publishedJobs,
    }),
    [overview],
  );

  return {
    user,
    stats,
    handleSignOut,
    loading: overview.isLoading,
    error: overview.isError ? 'We could not load your profile.' : null,
    refetch: overview.refetch,
  };
}
