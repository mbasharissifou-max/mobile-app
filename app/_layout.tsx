import '../global.css';
import { useEffect } from 'react';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { AppProviders } from '../src/providers/AppProviders';
import { useAuth } from '../src/shared/context/AuthContext';
import { ROUTES } from '../src/constants/routes';
import { UserRole } from '../src/constants/enums';
import { getPostAuthRoute } from '@/shared/utils/postAuthRoutes';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Toaster } from '../src/shared/components/ui/Toast/Toaster';
import MessengerBootstrap from '../src/features/messaging/components/MessengerBootstrap';
import CallOverlay from '../src/features/messaging/calls/CallOverlay';

SplashScreen.preventAutoHideAsync();

// Which role may open which top-level route group.
const GROUP_ROLE: Record<string, string> = {
  '(military)': UserRole.MILITARY,
  '(landlord)': UserRole.LANDLORD,
  '(service-provider)': UserRole.SERVICE_PROVIDER,
};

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
    } else if (isAuthenticated && (inAuthGroup || inOnboarding)) {
      // Same role/profileCompletedAt logic as app/index.tsx (splash) —
      // kept in one shared helper (getPostAuthRoute) so the two guards
      // can never disagree with each other again.
      router.replace(getPostAuthRoute(user));
    } else if (isAuthenticated && user) {
      // Signed in: never let a user wander into another role's screens.
      const requiredRole = segments[0] ? GROUP_ROLE[segments[0]] : undefined;
      if (requiredRole && user.role !== requiredRole) {
        router.replace(getPostAuthRoute(user));
      }
    }
  }, [isAuthenticated, isReady, user, segments]);

  return null;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProviders>
      <AuthGuard />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(military)" />
        <Stack.Screen name="(landlord)" />
        <Stack.Screen name="(service-provider)" />
      </Stack>
      <MessengerBootstrap />
      <CallOverlay />
      <Toaster />
    </AppProviders>
  );
}