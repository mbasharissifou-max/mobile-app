import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validatePassword } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useCreatePassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const getStrength = (): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak';
    if (password.length < 10 || !/[A-Z]/.test(password) || !/\d/.test(password)) return 'medium';
    return 'strong';
  };

  const handleReset = async () => {
    if (!validatePassword(password)) { toast.error('Weak Password', 'Min. 8 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Mismatch', 'Passwords do not match.'); return; }

    setIsLoading(true);
    try {
      await authService.resetPassword(password);
      toast.success('Password Updated!', 'You can now sign in.');
      router.replace(ROUTES.AUTH.SUCCESS);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Reset failed.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset };
};