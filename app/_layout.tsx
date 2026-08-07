// app/_layout.tsx
import '../global.css';
import { useEffect } from 'react';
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
    
    // FIX: If segments[0] doesn't exist (undefined), we are on the root '/' splash screen.
    const isSplashScreen = !segments[0] || segments[0] === 'index';

    // If not logged in, and NOT on auth, onboarding, or splash -> go to login
    if (!isAuthenticated && !inAuthGroup && !inOnboarding && !isSplashScreen) {
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(military)');
    }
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