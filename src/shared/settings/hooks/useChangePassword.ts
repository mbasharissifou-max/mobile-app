import { useState, useCallback } from 'react';
import { useToast } from '@/shared/hooks/useToast';
import { extractErrorMessage } from '@/shared/utils/apiError';
import { useChangeOwnPasswordMutation } from '@/features/auth/services/accountApi';

export type PasswordErrors = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

const MIN_LENGTH = 8;
const MAX_LENGTH = 72;

/** Change the signed-in user's password (needs the current one). */
export function useChangePassword() {
  const toast = useToast();
  const [changePassword, { isLoading }] = useChangeOwnPasswordMutation();

  const [currentPassword, setCurrentPasswordRaw] = useState('');
  const [newPassword, setNewPasswordRaw] = useState('');
  const [confirmPassword, setConfirmPasswordRaw] = useState('');
  const [errors, setErrors] = useState<PasswordErrors>({});

  const clear = (key: keyof PasswordErrors) =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  const setCurrentPassword = useCallback((v: string) => {
    setCurrentPasswordRaw(v);
    clear('currentPassword');
  }, []);
  const setNewPassword = useCallback((v: string) => {
    setNewPasswordRaw(v);
    clear('newPassword');
  }, []);
  const setConfirmPassword = useCallback((v: string) => {
    setConfirmPasswordRaw(v);
    clear('confirmPassword');
  }, []);

  const handleChangePassword = useCallback(async () => {
    if (isLoading) return;
    const found: PasswordErrors = {};
    if (!currentPassword) found.currentPassword = 'Enter your current password.';
    if (!newPassword) found.newPassword = 'Enter a new password.';
    else if (newPassword.length < MIN_LENGTH) found.newPassword = `Use at least ${MIN_LENGTH} characters.`;
    else if (newPassword.length > MAX_LENGTH) found.newPassword = `Use at most ${MAX_LENGTH} characters.`;
    else if (newPassword === currentPassword) found.newPassword = 'Choose a password you have not used just now.';
    if (!confirmPassword) found.confirmPassword = 'Repeat the new password.';
    else if (confirmPassword !== newPassword) found.confirmPassword = 'The passwords do not match.';

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      await changePassword({ currentPassword, newPassword }).unwrap();
      toast.success('Password updated', 'Your other devices have been signed out.');
      setCurrentPasswordRaw('');
      setNewPasswordRaw('');
      setConfirmPasswordRaw('');
    } catch (e: any) {
      const apiFields: { field: string; message: string }[] = Array.isArray(e?.fieldErrors) ? e.fieldErrors : [];
      const mapped: PasswordErrors = {};
      for (const f of apiFields) {
        if (f.field === 'currentPassword') mapped.currentPassword = f.message;
        else if (f.field === 'newPassword') mapped.newPassword = f.message;
      }
      if (Object.keys(mapped).length > 0) {
        setErrors(mapped);
      } else {
        toast.error('Could not update password', extractErrorMessage(e, 'Please try again.'));
      }
    }
  }, [changePassword, confirmPassword, currentPassword, isLoading, newPassword, toast]);

  return {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    errors,
    saving: isLoading,
    handleChangePassword,
  };
}
