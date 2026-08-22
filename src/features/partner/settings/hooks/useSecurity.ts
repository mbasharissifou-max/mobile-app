import { useState, useCallback } from 'react';
import { useToast } from '@/shared/hooks/useToast';

export function useSecurity() {
  const toast = useToast();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleChangePassword = useCallback(() => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    toast.success('Password updated!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  }, [currentPassword, newPassword, confirmPassword, toast]);

  const handleDeleteAccount = useCallback(() => {
    toast.info('Account deletion requested. You will receive a confirmation email.');
    setShowDeleteConfirm(false);
  }, [toast]);

  return {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleChangePassword,
    handleDeleteAccount,
  };
}
