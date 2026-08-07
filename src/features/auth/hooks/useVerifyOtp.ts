import { useState, useEffect, useRef } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess, toastInfo } from '../../../shared/utils/toast';

export const useVerifyOtp = (flow: 'signup' | 'reset' = 'reset') => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60); // 1 minute timer
  
  // Use a ref to always have the latest flow value, preventing stale closures
  const flowRef = useRef(flow);
  useEffect(() => {
    flowRef.current = flow;
  }, [flow]);

  // Countdown timer effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleVerify = async (otpValue: string) => {
    if (otpValue.length !== 6 || isLoading) return;
    
    setIsLoading(true);
    try {
      await authService.verifyOtp(otpValue);
      
      // Read the flow from the ref
      if (flowRef.current === 'signup') {
        router.replace(ROUTES.ONBOARDING.ROLE_SELECTION);
      } else {
        router.push(ROUTES.AUTH.CREATE_PASSWORD);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Verification failed.';
      toastError('Invalid Code', message);
      setOtp(''); // Reset OTP on failure
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-verify when OTP reaches 6 digits
  useEffect(() => {
    if (otp.length === 6) {
      handleVerify(otp);
    }
  }, [otp]);

  const resendCode = () => {
    if (timer === 0) {
      setTimer(60); // Reset timer
      setOtp(''); // Clear inputs
      toastSuccess('Code Resent', 'A new OTP has been sent to your email.');
    } else {
      toastInfo('Please Wait', `You can resend the code in ${timer}s`);
    }
  };

  return { otp, setOtp, isLoading, handleVerify, timer, resendCode };
};