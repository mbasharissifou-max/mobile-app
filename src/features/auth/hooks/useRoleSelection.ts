import { useState } from 'react';
import { router } from 'expo-router';
import { onboardingService } from '../../onboarding/services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';
import { Role, UserRole } from '../../onboarding/types/onboarding.types';

const ROLES: Role[] = [
  { id: 'military_family', title: 'Military Family', subtitle: 'Active duty, veterans & military spouses seeking verified relocation support.', iconName: 'shield' },
  { id: 'landlord', title: 'Landlord / Property Manager', subtitle: 'List and manage properties for verified military tenants.', iconName: 'business' },
  { id: 'base_partner', title: 'Base Partner', subtitle: 'Provide housing, services, schools, and support to military families.', iconName: 'briefcase' },
];

export const useRoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('military_family');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      await onboardingService.saveRole(selectedRole);
     router.push(ROUTES.AUTH.LOCATION_INFO);
    } catch {
      toast.error('Error', 'Could not save your selection. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { roles: ROLES, selectedRole, setSelectedRole, isLoading, handleContinue };
};