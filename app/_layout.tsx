// app/_layout.tsx
import '../global.css';
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { AppProviders } from '../src/providers/AppProviders';
import { useAuth } from '../src/shared/context/AuthContext';
import { UserRole } from '../src/constants/enums';
import { ROUTES } from '../src/constants/routes';

function AuthGuard() {
  const { isAuthenticated, isReady, user } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments[0] === '(onboarding)';
    const isSplashScreen = !segments[0] || segments[0] === 'index';

    if (!isAuthenticated && !inAuthGroup && !inOnboarding && !isSplashScreen) {
      router.replace(ROUTES.AUTH.LOGIN);
    } else if (isAuthenticated && inAuthGroup) {
      // Role-aware redirect
      switch (user?.role) {
        case UserRole.LANDLORD:
          router.replace(ROUTES.LANDLORD.HOME);
          break;
        case UserRole.PARTNER:
          router.replace(ROUTES.PARTNER.HOME);
          break;
        case UserRole.MILITARY:
        default:
          router.replace(ROUTES.MILITARY.HOME);
          break;
      }
    }
  }, [isAuthenticated, isReady, user, segments]);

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
        <Stack.Screen name="(landlord)" />
        <Stack.Screen name="(partner)" />
      </Stack>
    </AppProviders>
  );
}