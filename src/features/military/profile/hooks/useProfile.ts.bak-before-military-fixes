import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import type { ProfileStats } from '../types/profile.types';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { useGetPcsDashboardQuery } from '../../home/services/homeApi';
import { useSavedIds } from '../../properties/hooks/useSaveIds';
import { useGetMyMovesQuery } from '../services/profileApi';

function formatDate(value?: string | null): string {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function useProfile() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const toast = useToast();
  const { savedIds, refetch: refetchSaved } = useSavedIds();
  const { data: pcs, refetch: refetchPcs } = useGetPcsDashboardQuery();
  const { data: moves, refetch: refetchMoves } = useGetMyMovesQuery();
  const refetch = () => Promise.all([refetchSaved(), refetchPcs(), refetchMoves()]);

  const stats: ProfileStats = {
    propertiesSaved: savedIds.size,
    completedMoves: (moves ?? []).filter((m) => new Date(m.moveDate).getTime() < Date.now()).length,
    activeChecklist: Math.max(0, (pcs?.totalCount ?? 0) - (pcs?.completedCount ?? 0)),
  };

  const userName = user?.name || '';
  const userEmail = user?.email || '';
  const userPhone = user?.phone || '—';
  const userLocation = user?.dutyStation || '—';
  const pcsStatus = user?.pcsStatus || '—';
  const reportDate = formatDate(user?.reportDate);

  const userInitials = userName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
    userName,
    userEmail,
    userPhone,
    userLocation,
    pcsStatus,
    reportDate,
    userInitials,
    stats,
    handleSignOut,
    refetch,
  };
}