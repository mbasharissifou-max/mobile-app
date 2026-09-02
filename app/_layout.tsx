import '../global.css';
import { useEffect } from 'react';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { AppProviders } from '../src/providers/AppProviders';
import { useAuth } from '../src/shared/context/AuthContext';
import { UserRole } from '../src/constants/enums';
import { ROUTES } from '../src/constants/routes';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Toaster } from '../src/shared/components/ui/Toast/Toaster';

SplashScreen.preventAutoHideAsync();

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
      // Unauthenticated users always go to onboarding (auth group included)
      router.replace(ROUTES.AUTH.LOGIN);
} else if (isAuthenticated && (inAuthGroup || inOnboarding)) {
  if (!user?.role) {
    router.replace(ROUTES.AUTH.ROLE_SELECTION);
  } else if (!user.profileCompletedAt) {
    // Role picked but onboarding not finished — send to the right step,
    // not home.
    switch (user.role) {
      case UserRole.LANDLORD:
        router.replace(ROUTES.AUTH.LANDLORD_VERIFICATION);
        break;
      case UserRole.PARTNER:
        router.replace(ROUTES.AUTH.PARTNER_SETUP);
        break;
      case UserRole.MILITARY:
        router.replace(ROUTES.AUTH.LOCATION_INFO);
        break;
    }
  } else {
    switch (user.role) {
      case UserRole.LANDLORD:
        router.replace(ROUTES.LANDLORD.HOME);
        break;
      case UserRole.PARTNER:
        router.replace(ROUTES.PARTNER.HOME);
        break;
      case UserRole.MILITARY:
        router.replace(ROUTES.MILITARY.HOME);
        break;
    }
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
        <Stack.Screen name="(partner)" />
      </Stack>
      <Toaster />
    </AppProviders>
  );
}