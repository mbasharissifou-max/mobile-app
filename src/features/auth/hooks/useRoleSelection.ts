// src/features/auth/hooks/useRoleSelection.ts
import { useState } from 'react';
import { router } from 'expo-router';
import { useSelectRoleMutation } from '../services/authApi';
import { useAuth } from '../../../shared/context/AuthContext';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';
import { UserRole } from '../../../constants/enums';

export interface Role {
  id: UserRole;
  title: string;
  subtitle: string;
  iconName: 'shield' | 'business' | 'briefcase';
}

const ROLES: Role[] = [
  {
    id: UserRole.MILITARY,
    title: 'Military Family',
    subtitle: 'Active duty, veterans & military spouses seeking verified relocation support.',
    iconName: 'shield',
  },
  {
    id: UserRole.LANDLORD,
    title: 'Landlord / Property Manager',
    subtitle: 'List and manage properties for verified military families.',
    iconName: 'business',
  },
  {
    id: UserRole.SERVICE_PROVIDER,
    title: 'Service Provider',
    subtitle: 'Moving companies, cleaning services, storage facilities, daycare centers & schools.',
    iconName: 'briefcase',
  },
];

function extractErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message?: unknown }).message) || fallback;
  }
  return fallback;
}

export const useRoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.MILITARY);
  const [selectRole, { isLoading }] = useSelectRoleMutation();
  const { updateUser } = useAuth();
  const toast = useToast();

  const handleContinue = async () => {
    try {
      const updatedUser = await selectRole({ role: selectedRole }).unwrap();
      // Critical: AuthContext's user.role must reflect the new role before
      // navigating — AuthGuard (app/_layout.tsx) checks user?.role on every
      // route change, and if it's still null it treats the account as
      // roleless and bounces straight back to ROLE_SELECTION.
      await updateUser(updatedUser);

      if (selectedRole === UserRole.LANDLORD) {
        router.push(ROUTES.AUTH.LANDLORD_VERIFICATION);
        return;
      }
      if (selectedRole === UserRole.SERVICE_PROVIDER) {
        router.push(ROUTES.AUTH.SERVICE_PROVIDER_SETUP);
        return;
      }
      if (selectedRole === UserRole.PARTNER) {
        router.push(ROUTES.AUTH.PARTNER_SETUP);
        return;
      }
      // Military
      router.push(ROUTES.AUTH.LOCATION_INFO);
    } catch (error) {
      toast.error('Error', extractErrorMessage(error, 'Could not save your selection. Try again.'));
    }
  };

  return {
    roles: ROLES,
    selectedRole,
    setSelectedRole,
    isLoading,
    handleContinue,
  };
};