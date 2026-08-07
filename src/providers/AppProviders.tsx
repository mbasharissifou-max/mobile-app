// src/providers/AppProviders.tsx
import React, { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../shared/context/AuthContext';
import { MovePlanProvider } from '../shared/context/MovePlanContext';

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <MovePlanProvider>
          {children}
        </MovePlanProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
};