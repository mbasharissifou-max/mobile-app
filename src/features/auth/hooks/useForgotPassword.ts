import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '@//features/auth/services/authService';
import { validateEmail } from '@//shared/utils/validation';
import { useToast } from '../../../shared/hooks/useToast';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSendOtp = async () => {
    if (!email) {
      toast.error('Missing Email', 'Please enter your registered email.');
      return;
    }

    if (!validateEmail(email)) {
      toast.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.requestPasswordReset(email);
      toast.success('OTP Sent', `A secure reset code has been sent to ${email}`);
      router.push('/auth/verify-otp');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send OTP.';
      toast.error('Request Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, isLoading, handleSendOtp };
};