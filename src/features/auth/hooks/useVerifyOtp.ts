import { useState, useEffect, useRef } from 'react';
import { router } from 'expo-router';
import {
  useVerifyRegistrationOtpMutation,
  useResendRegistrationOtpMutation,
  useVerifyForgotPasswordOtpMutation,
  useForgotPasswordMutation,
} from '../services/authApi';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess, toastInfo } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const useVerifyOtp = (flow: 'signup' | 'reset' = 'reset', email: string = '') => {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60); // 1 minute timer
  const { login } = useAuth();

  const [verifyRegistrationOtp, { isLoading: isVerifyingSignup }] = useVerifyRegistrationOtpMutation();
  const [resendRegistrationOtp] = useResendRegistrationOtpMutation();
  const [verifyForgotPasswordOtp, { isLoading: isVerifyingReset }] = useVerifyForgotPasswordOtpMutation();
  const [forgotPassword] = useForgotPasswordMutation();
  const isLoading = isVerifyingSignup || isVerifyingReset;

  // Use refs to always have the latest flow/email, preventing stale closures.
  const flowRef = useRef(flow);
  const emailRef = useRef(email);
  useEffect(() => {
    flowRef.current = flow;
    emailRef.current = email;
  }, [flow, email]);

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
    const currentEmail = emailRef.current;
    if (!currentEmail) {
      toastError('Missing Email', 'We lost track of which email to verify — please go back and try again.');
      return;
    }

    try {
      if (flowRef.current === 'signup') {
        // Completes registration and logs the user in in one step.
        // Navigation after this is owned entirely by AuthGuard (app/_layout.tsx),
        // which reacts to isAuthenticated flipping true and routes roleless
        // users to ROLE_SELECTION. Calling router.replace here too raced
        // AuthGuard's own redirect and intermittently sent users to
        // MILITARY.HOME instead, and unmounted this screen mid-toast.
        const result = await verifyRegistrationOtp({ email: currentEmail, otp: otpValue }).unwrap();
        await login(result.user, result.accessToken, result.refreshToken);
        toastSuccess(result.message);
      } else {
        // Reset flow: verifying the OTP only unlocks change-password; it
        // doesn't log the user in.
        const result = await verifyForgotPasswordOtp({ email: currentEmail, otp: otpValue }).unwrap();
        toastSuccess(result.message);
        router.push(`${ROUTES.AUTH.CREATE_PASSWORD}?email=${encodeURIComponent(currentEmail)}`);
      }
    } catch (error) {
      // For an email that was never registered, forgotPassword never issues
      // an OTP (by design — see AuthService.forgotPassword), so this always
      // fails here with "No active code found. Request a new one." — that
      // specific reason lives in error.fieldErrors, not error.message,
      // which is why extractErrorMessage checks fieldErrors first.
      toastError(extractErrorMessage(error, 'Verification failed.'));
      setOtp(''); // Reset OTP on failure
    }
  };

  // Auto-verify when OTP reaches 6 digits
  useEffect(() => {
    if (otp.length === 6) {
      handleVerify(otp);
    }
  }, [otp]);

  const resendCode = async () => {
    if (timer !== 0) {
      toastInfo('Please Wait', `You can resend the code in ${timer}s`);
      return;
    }
    const currentEmail = emailRef.current;
    if (!currentEmail) {
      toastError('Missing Email', 'We lost track of which email to resend to — please go back and try again.');
      return;
    }

    try {
      if (flowRef.current === 'signup') {
        const result = await resendRegistrationOtp({ email: currentEmail }).unwrap();
        setTimer(60);
        setOtp('');
        toastSuccess(result.message);
      } else {
        // Reuses the same OTP channel as the initial forgot-password call.
        const result = await forgotPassword({ email: currentEmail }).unwrap();
        setTimer(60);
        setOtp('');
        toastSuccess(result.message);
      }
    } catch (error) {
      toastError(extractErrorMessage(error, 'Failed to resend code.'));
    }
  };

  return { otp, setOtp, isLoading, handleVerify, timer, resendCode };
};