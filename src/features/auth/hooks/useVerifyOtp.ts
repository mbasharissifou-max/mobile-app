import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export const useVerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast.error('Incomplete', 'Please enter the full 6-digit code.');
      return;
    }
    setIsLoading(true);
    try {
      await authService.verifyOtp(otp);
      router.push(ROUTES.AUTH.CREATE_PASSWORD);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Verification failed.';
      toast.error('Invalid Code', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { otp, setOtp, isLoading, handleVerify };
};