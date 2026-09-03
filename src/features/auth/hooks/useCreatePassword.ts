import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useChangePasswordMutation } from '../services/authApi';
import { validatePassword } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const useCreatePassword = () => {
  // Passed forward from ForgotPasswordScreen -> VerifyOtpScreen -> here.
  // change-password on the backend requires a verified-but-unconsumed OTP
  // ticket for this exact email (see AuthService.changePassword), so this
  // has to be the same email the OTP was verified for.
  const { email } = useLocalSearchParams<{ email: string }>();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const getStrength = (): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak';
    if (password.length < 10 || !/[A-Z]/.test(password) || !/\d/.test(password)) return 'medium';
    return 'strong';
  };

  const handleReset = async () => {
    if (!email) {
      toastError('Missing Email', 'We lost track of which account this is for — please start over.');
      return;
    }
    if (!validatePassword(password)) {
      toastError('Weak Password', 'Min. 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      toastError('Mismatch', 'Passwords do not match.');
      return;
    }

    try {
      await changePassword({ email, newPassword: password }).unwrap();
      toastSuccess('Password Updated!', 'You can now sign in.');
      router.replace(ROUTES.AUTH.SUCCESS);
    } catch (error) {
      toastError(extractErrorMessage(error, 'Reset failed.'));
    }
  };

  return { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset };
};