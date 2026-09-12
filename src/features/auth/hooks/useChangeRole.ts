import { router } from 'expo-router';
import { useClearRoleMutation } from '../services/authApi';
import { useAuth } from '../../../shared/context/AuthContext';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export function useChangeRole() {
  const [clearRole, { isLoading }] = useClearRoleMutation();
  const { updateUser } = useAuth();
  const toast = useToast();

  const handleChangeRole = async () => {
    try {
      const updatedUser = await clearRole().unwrap();
      await updateUser(updatedUser);
      router.replace(ROUTES.AUTH.ROLE_SELECTION);
    } catch (error) {
      toast.error('Error', 'Could not change role. Try again.');
    }
  };

  return { handleChangeRole, isChangingRole: isLoading };
}