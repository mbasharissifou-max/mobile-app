import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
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

// Only the email is ever stored here, never the password.
const REMEMBERED_EMAIL_KEY = 'houseops_remembered_email';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const toast = useToast();
  const { login, logout } = useAuth();
  const [loginMutation, { isLoading }] = useLoginMutation();

  // Prefill the email saved by a previous "Remember me" login.
  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(REMEMBERED_EMAIL_KEY)
      .then((saved) => {
        if (cancelled || !saved) return;
        setEmail((current) => current || saved);
        setRememberMe(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { toast.error('Missing Fields', 'Please enter your email and password.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Please enter a valid email address.'); return; }

    try {
      const result = await loginMutation({ email, password, rememberMe }).unwrap();

      // Remember me: keep the email for next time; unchecked clears it.
      try {
        if (rememberMe) await AsyncStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
        else await AsyncStorage.removeItem(REMEMBERED_EMAIL_KEY);
      } catch {
        // Not being able to remember the email must never block sign-in.
      }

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