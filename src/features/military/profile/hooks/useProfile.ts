import { useCallback, useMemo } from 'react';
import { useRouter } from 'expo-router';
import type { ProfileStats } from '../types/profile.types';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { useGetPcsDashboardQuery } from '../../home/services/homeApi';
import { mapMovePlan } from '../../home/utils/mappers';
import { useSavedIds } from '../../properties/hooks/useSaveIds';
import { useGetAccountQuery, useGetMyMovesQuery } from '../services/profileApi';

/**
 * "2026-08-15" -> Aug 15, 2026. Date-only strings are read as LOCAL dates —
 * `new Date('2026-08-15')` is UTC midnight and shows the previous day in the US.
 */
function formatDate(value?: string | null): string {
  if (!value) return 'Not set';
  const dateOnly = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const d = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(value);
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
  // Fresh account from the server — the cached sign-in user never had the
  // duty station / PCS details, which is why the card used to show blanks.
  const { data: account, refetch: refetchAccount } = useGetAccountQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const refetch = () => Promise.all([refetchSaved(), refetchPcs(), refetchMoves(), refetchAccount()]);

  const me = account ?? user;
  const movePlan = useMemo(() => mapMovePlan(pcs), [pcs]);

  const stats: ProfileStats = {
    propertiesSaved: savedIds.size,
    completedMoves: (moves ?? []).filter((m) => new Date(m.moveDate).getTime() < Date.now()).length,
    activeChecklist: Math.max(0, (pcs?.totalCount ?? 0) - (pcs?.completedCount ?? 0)),
  };

  const userName = me?.name || '';
  const userEmail = me?.email || '';
  const userPhone = me?.phone || '—';
  const avatarUrl = me?.avatarUrl || undefined;

  // Location: the duty station they entered, else the city from onboarding.
  const userLocation =
    me?.dutyStation?.trim() || me?.militaryProfile?.currentCity?.trim() || 'Not set';

  // PCS status: an explicit status if one is stored, else taken from the move
  // plan (Planning / In Progress / Complete).
  const pcsStatus =
    me?.pcsStatus?.trim() ||
    movePlan?.status ||
    (pcs ? 'No move planned' : '—');

  // Report date: an explicit date if stored, else the move date from the plan
  // (or the moving date given during onboarding).
  const reportDate = formatDate(
    me?.reportDate || movePlan?.moveDate || me?.militaryProfile?.movingDate,
  );

  const userInitials = userName
    .split(' ')
    .filter(Boolean)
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
    avatarUrl,
    stats,
    handleSignOut,
    refetch,
  };
}
