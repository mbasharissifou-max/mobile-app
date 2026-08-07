import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validateEmail } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSendOTP = async () => {
    if (!validateEmail(email)) {
      toast.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    try {
      await authService.requestPasswordReset(email);
      toast.success('OTP Sent', `Check your inbox at ${email}.`);
      router.push(ROUTES.AUTH.VERIFY_OTP);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send OTP.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, isLoading, handleSendOTP };
};