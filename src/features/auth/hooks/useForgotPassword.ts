import { useState } from 'react';
import { router } from 'expo-router';
import { useForgotPasswordMutation } from '../services/authApi';
import { validateEmail } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const handleSendOTP = async () => {
    if (!validateEmail(email)) {
      toastError('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    try {
      const result = await forgotPassword({ email }).unwrap();
      toastSuccess(result.message);
      // VerifyOtpScreen needs both flow and email — flow picks which
      // verify mutation useVerifyOtp calls, email says which account.
      router.push(
        `${ROUTES.AUTH.VERIFY_OTP}?flow=reset&email=${encodeURIComponent(email)}`,
      );
    } catch (error) {
      toastError(extractErrorMessage(error, 'Failed to send OTP.'));
    }
  };

  return { email, setEmail, isLoading, handleSendOTP };
};