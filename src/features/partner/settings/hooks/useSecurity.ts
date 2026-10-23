import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { extractErrorMessage } from '@/shared/utils/apiError';
import { useDeleteOwnAccountMutation } from '@/features/auth/services/accountApi';
import { useChangePassword } from './useChangePassword';

/** Security screen: change password + delete the account. */
export function useSecurity() {
  const router = useRouter();
  const toast = useToast();
  const { logout } = useAuth();
  const password = useChangePassword();
  const [deleteAccount, { isLoading: deleting }] = useDeleteOwnAccountMutation();

  const [showDeleteConfirm, setShowDeleteConfirmRaw] = useState(false);
  const [deletePassword, setDeletePasswordRaw] = useState('');
  const [deleteError, setDeleteError] = useState<string | undefined>();

  const setShowDeleteConfirm = useCallback((open: boolean) => {
    setShowDeleteConfirmRaw(open);
    if (!open) {
      setDeletePasswordRaw('');
      setDeleteError(undefined);
    }
  }, []);

  const setDeletePassword = useCallback((value: string) => {
    setDeletePasswordRaw(value);
    setDeleteError(undefined);
  }, []);

  const handleDeleteAccount = useCallback(async () => {
    if (deleting) return;
    if (!deletePassword) {
      setDeleteError('Enter your password to continue.');
      return;
    }
    try {
      await deleteAccount({ password: deletePassword }).unwrap();
    } catch (e: any) {
      const field = Array.isArray(e?.fieldErrors)
        ? (e.fieldErrors as { field: string; message: string }[]).find((f) => f.field === 'password')
        : undefined;
      setDeleteError(field?.message ?? extractErrorMessage(e, 'Could not delete your account. Please try again.'));
      return;
    }
    // The account is gone: sign out locally and go back to the login screen.
    setShowDeleteConfirm(false);
    try {
      await logout();
    } catch {
      // Nothing to undo - the server session is already closed.
    }
    toast.success('Account deleted', 'Your account has been closed.');
    router.replace('/(auth)/login');
  }, [deleteAccount, deletePassword, deleting, logout, router, setShowDeleteConfirm, toast]);

  return {
    ...password,
    showDeleteConfirm,
    setShowDeleteConfirm,
    deletePassword,
    setDeletePassword,
    deleteError,
    deleting,
    handleDeleteAccount,
  };
}
