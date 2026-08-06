import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '@//features/auth/services/authService';
import { validatePassword } from '@//shared/utils/validation';
import { useToast } from '../../../shared/hooks/useToast';

export const useCreatePassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleUpdatePassword = async () => {
    if (!validatePassword(password)) {
      toast.error('Weak Password', 'Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Mismatch', 'Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword(password);
      toast.success('Password Updated', 'You can now sign in with your new password.');
      router.replace('/auth/login');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update password.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { password, setPassword, confirmPassword, setConfirmPassword, isLoading, handleUpdatePassword };
};