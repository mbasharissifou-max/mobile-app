import { useState } from 'react';
import { router } from 'expo-router';
import { useLoginMutation } from '../services/authApi';
import { useToast } from '../../../shared/hooks/useToast';
import { useAuth } from '../../../shared/context/AuthContext';
import { validateEmail } from '../../../shared/utils/validation';
import {
  getPostAuthRoute,
  isSupportedRole,
  UNSUPPORTED_ROLE_MESSAGE,
  UNSUPPORTED_ROLE_TITLE,
} from '../../../shared/utils/postAuthRoutes';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const toast = useToast();
  const { login, logout } = useAuth();
  const [loginMutation, { isLoading }] = useLoginMutation();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { toast.error('Missing Fields', 'Please enter your email and password.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Please enter a valid email address.'); return; }

    try {
      const result = await loginMutation({ email, password, rememberMe }).unwrap();

      // A role the app no longer supports (e.g. a retired base partner
      // account): the login mutation already stored tokens, so sign out
      // server-side and locally, and never navigate.
      if (!isSupportedRole(result.user.role)) {
        await logout();
        toast.error(UNSUPPORTED_ROLE_TITLE, UNSUPPORTED_ROLE_MESSAGE);
        return;
      }

      await login(result.user, result.accessToken, result.refreshToken);
      toast.success(result.message);

      // The backend tells us whether role-selection / profile-completion
      // still needs to happen; getPostAuthRoute picks the screen.
      router.replace(
        getPostAuthRoute({
          ...result.user,
          profileCompletedAt: result.profileComplete
            ? result.user.profileCompletedAt ?? new Date().toISOString()
            : null,
        }),
      );
    } catch (error) {
      const message =
        error && typeof error === 'object' && 'message' in error
          ? String((error as { message?: unknown }).message)
          : 'Login failed.';
      toast.error(message);
    }
  };

  return { email, setEmail, password, setPassword, rememberMe, setRememberMe, isLoading, handleLogin };
};