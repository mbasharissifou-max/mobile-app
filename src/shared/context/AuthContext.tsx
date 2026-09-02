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
import { registerSessionExpiredHandler } from '../../store/baseQuery';
import { useLogoutMutation } from '../../features/auth/services/authApi';
import { ROUTES } from '../../constants/routes';

const USER_CACHE_KEY = 'houseops_user';

interface AuthContextType extends AuthState {
  login: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  isReady: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [logoutMutation] = useLogoutMutation();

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
        setIsReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    registerSessionExpiredHandler(() => {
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
    await Promise.all([clearStoredTokens(), AsyncStorage.removeItem(USER_CACHE_KEY)]);
    setUser(null);
    setToken(null);
  };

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
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};