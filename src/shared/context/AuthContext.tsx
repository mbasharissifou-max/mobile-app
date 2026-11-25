// src/shared/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { User, AuthState } from '../../types';
import {
  getStoredAccessToken,
  setStoredTokens,
  clearStoredTokens,
} from '../../services/tokenStorage';
import { useDispatch } from 'react-redux';
import { registerSessionExpiredHandler } from '../../store/baseQuery';
import { RESET_STORE } from '../../store/store';
import { useLogoutMutation, useLazyGetMeQuery } from '../../features/auth/services/authApi';
import { ROUTES } from '../../constants/routes';
import { disconnectMessagingSocket } from '@/features/messaging/hooks/useMessagingSocket';
import { toastError } from '../utils/toast';
import {
  isSupportedRole,
  UNSUPPORTED_ROLE_MESSAGE,
  UNSUPPORTED_ROLE_TITLE,
} from '../utils/postAuthRoutes';

const USER_CACHE_KEY = 'houseops_user';

interface AuthContextType extends AuthState {
  login: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  isReady: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [logoutMutation] = useLogoutMutation();
  const [triggerGetMe] = useLazyGetMeQuery();

  useEffect(() => {
    (async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([
          getStoredAccessToken(),
          AsyncStorage.getItem(USER_CACHE_KEY),
        ]);
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch {
      } finally {
        // Cached data (if any) is already in state at this point — this
        // unblocks navigation/splash immediately. The effect below then
        // reconciles against the server in the background so a stale
        // cache (e.g. profileCompletedAt set server-side by a flow that
        // hasn't synced back yet, or state changed from another device)
        // self-heals on the next app open without the user noticing.
        setIsReady(true);
      }
    })();
  }, []);

  // Stale-while-revalidate: once we have a token, silently refetch the
  // canonical user from GET /users/me and patch the cache if it differs.
  // Runs after isReady so it never blocks the splash/first paint. Network
  // or auth failures here are intentionally swallowed — a real 401 is
  // already handled by registerSessionExpiredHandler below, and a plain
  // network hiccup just means we keep using the cached user until the
  // next successful reconciliation.
  useEffect(() => {
    if (!isReady || !token) return;
    (async () => {
      try {
        const freshUser = await triggerGetMe().unwrap();
        await updateUser(freshUser);
      } catch {
        // ignore — keep cached user, try again next cold start
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, token]);

  useEffect(() => {
    registerSessionExpiredHandler((reason) => {
      if (reason === 'suspended') {
        toastError('Account suspended', 'Your account has been suspended. Please contact support for help.');
      }
      setUser(null);
      setToken(null);
      AsyncStorage.removeItem(USER_CACHE_KEY).catch(() => {});
      router.replace(ROUTES.AUTH.LOGIN);
    });
  }, []);

  const login = async (newUser: User, accessToken: string, refreshToken: string) => {
    setIsLoading(true);
    try {
      await Promise.all([
        setStoredTokens(accessToken, refreshToken),
        AsyncStorage.setItem(USER_CACHE_KEY, JSON.stringify(newUser)),
      ]);
      setUser(newUser);
      setToken(accessToken);
    } finally {
      setIsLoading(false);
    }
  };

  // Patches the cached user in place — e.g. after select-role or a
  // profile-completion call returns an updated record — without touching
  // tokens or triggering a fresh login.
  const updateUser = async (updatedUser: User) => {
    await AsyncStorage.setItem(USER_CACHE_KEY, JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const logout = async () => {
    try {
      // Best-effort — invalidates the refresh token server-side. Still
      // clear local state even if this fails (e.g. already expired, or
      // times out per the 10s cap in baseQuery.ts).
      await logoutMutation().unwrap();
    } catch {
      // ignore — we're logging out locally regardless
    }
    disconnectMessagingSocket();
    await Promise.all([clearStoredTokens(), AsyncStorage.removeItem(USER_CACHE_KEY)]);
    // Drop every cached API response so the next account on this phone
    // never sees this user's conversations, properties or bookings.
    dispatch({ type: RESET_STORE });
    setUser(null);
    setToken(null);
  };

  // A role the app no longer has (e.g. the retired base partner role) has no
  // screens to open. Covers a fresh login, a cached user on cold start and the
  // /users/me refresh above: sign out and explain, instead of navigating to a
  // route that doesn't exist.
  useEffect(() => {
    if (!user || isSupportedRole(user.role)) return;
    (async () => {
      await logout();
      toastError(UNSUPPORTED_ROLE_TITLE, UNSUPPORTED_ROLE_MESSAGE);
      router.replace(ROUTES.AUTH.LOGIN);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated: !!token && !!user, isLoading, isReady, login, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};