// src/shared/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import { User, AuthState } from '../../types';

interface AuthContextType extends AuthState { login: (user: User, token: string) => Promise<void>; logout: () => Promise<void>; isReady: boolean; }
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN), AsyncStorage.getItem('houseops_user')]);
        if (storedToken && storedUser) { setToken(storedToken); setUser(JSON.parse(storedUser)); }
      } catch {} finally { setIsReady(true); }
    })();
  }, []);

  const login = async (newUser: User, newToken: string) => {
    setIsLoading(true);
    try {
      await Promise.all([AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, newToken), AsyncStorage.setItem('houseops_user', JSON.stringify(newUser))]);
      setUser(newUser); setToken(newToken);
    } finally { setIsLoading(false); }
  };
  const logout = async () => {
    await Promise.all([AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN), AsyncStorage.removeItem('houseops_user')]);
    setUser(null); setToken(null);
  };

  return <AuthContext.Provider value={{ user, token, isAuthenticated: !!token && !!user, isLoading, isReady, login, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = (): AuthContextType => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used within AuthProvider'); return ctx; };