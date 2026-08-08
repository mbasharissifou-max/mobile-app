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
    messages: 4,
    pcsCount: 3,
  };

  const userName = user?.name || 'Bashar Al-Rashidi';
  const userEmail = user?.email || 'bashar@example.com';
  const userInitials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const handleSignOut = useCallback(async () => {
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch {
      toast.error('Failed to sign out');
    }
  }, [logout, router, toast]);

  return {
    userName,
    userEmail,
    userInitials,
    stats,
    handleSignOut,
  };
}