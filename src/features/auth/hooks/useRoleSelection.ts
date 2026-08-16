// src/features/auth/hooks/useRoleSelection.ts

import {
  useState,
} from 'react';

import {
  router,
} from 'expo-router';

import {
  onboardingService,
} from '../../onboarding/services/onboardingService';

import {
  useToast,
} from '../../../shared/hooks/useToast';

import {
  ROUTES,
} from '../../../constants/routes';

import {
  UserRole,
} from '../../../constants/enums';

export interface Role {
  id: UserRole;
  title: string;
  subtitle: string;
  iconName:
    | 'shield'
    | 'business'
    | 'briefcase';
}

const ROLES: Role[] = [
  {
    id: UserRole.MILITARY,
    title: 'Military Family',
    subtitle:
      'Active duty, veterans & military spouses seeking verified relocation support.',
    iconName: 'shield',
  },

  {
    id: UserRole.LANDLORD,
    title: 'Landlord / Property Manager',
    subtitle:
      'List and manage properties for verified military tenants.',
    iconName: 'business',
  },

  {
    id: UserRole.PARTNER,
    title: 'Base Partner',
    subtitle:
      'Provide housing, services, schools, and support to military families.',
    iconName: 'briefcase',
  },
];

export const useRoleSelection = () => {
  const [
    selectedRole,
    setSelectedRole,
  ] = useState<UserRole>(
    UserRole.MILITARY
  );

  const [
    isLoading,
    setIsLoading,
  ] = useState(false);

  const toast = useToast();

  const handleContinue = async () => {
    setIsLoading(true);

    try {
      await onboardingService.saveRole(
        selectedRole
      );

      /*
       * LANDLORD / PROPERTY MANAGER
       *
       * Gets the new landlord verification
       * screen as Step 2.
       */
      if (
        selectedRole ===
        UserRole.LANDLORD
      ) {
        router.push(
          ROUTES.AUTH
            .LANDLORD_VERIFICATION
        );

        return;
      }

      /*
       * MILITARY
       *
       * NO CHANGE.
       *
       * Still goes to the existing
       * Location Info screen.
       *
       * Base Partner also stays on
       * the existing flow for now.
       */
      router.push(
        ROUTES.AUTH.LOCATION_INFO
      );
    } catch {
      toast.error(
        'Error',
        'Could not save your selection. Try again.'
      );
    } finally {
      setIsLoading(false);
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