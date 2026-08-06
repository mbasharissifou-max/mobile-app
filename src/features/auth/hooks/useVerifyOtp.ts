import { useState, useRef } from 'react';
import { router } from 'expo-router';
import { authService } from '@//features/auth/services/authService';
import { useToast } from '../../../shared/hooks/useToast';

export const useVerifyOtp = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(any | null)[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleChangeText = (text: string, index: number) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text.length === 1 && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpString = otp.join('');
    
    if (otpString.length < 6) {
      toast.error('Incomplete Code', 'Please enter the full 6-digit code.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.verifyOtp(otpString);
      toast.success('Verified!', 'Your identity has been confirmed.');
      router.push('/auth/create-password');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid code.';
      toast.error('Verification Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    toast.info('Code Resent', 'A new OTP has been sent to your email.');
  };

  return { otp, inputRefs, isLoading, handleChangeText, handleKeyPress, handleVerifyOtp, handleResendOtp };
};