import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import type { ProfileStats } from '../types/profile.types';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';

export function useProfile() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const toast = useToast();

  const stats: ProfileStats = {
    propertiesSaved: 12,
    completedMoves: 3,
    activeChecklist: 24,
  };

  const userName = user?.name || 'MSgt. James Rivera';
  const userEmail = user?.email || 'james.rivera@army.mil';
  const userPhone = user?.phone || '(910) 555-0184';
  const userLocation = user?.dutyStation || 'Fort Campbell, KY';
  const pcsStatus = user?.pcsStatus || 'Orders Received';
  const reportDate = user?.reportDate || 'Aug 15, 2024';

  const userInitials = userName
    .replace(/^[A-Za-z]+\.\s*/, '')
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
  };
}