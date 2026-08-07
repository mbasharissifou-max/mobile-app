// app/_layout.tsx
import '../global.css';
import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { AppProviders } from '../src/providers/AppProviders';
import { useAuth } from '../src/shared/context/AuthContext';

function AuthGuard() {
  const { isAuthenticated, isReady } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments[0] === '(onboarding)';
    if (!isAuthenticated && !inAuthGroup && !inOnboarding) { router.replace('/(auth)/login'); } 
    else if (isAuthenticated && inAuthGroup) { router.replace('/(military)'); }
  }, [isAuthenticated, isReady, segments]);
  return null;
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AuthGuard />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(military)" />
      </Stack>
    </AppProviders>
  );
}