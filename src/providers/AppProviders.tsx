// src/providers/AppProviders.tsx
import React, { ReactNode } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from '../store/store';
import { AuthProvider } from '../shared/context/AuthContext';
import { MovePlanProvider } from '../shared/context/MovePlanContext';

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <AuthProvider>
          <MovePlanProvider>
            {children}
          </MovePlanProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
};