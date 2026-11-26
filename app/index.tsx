import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';
import Logo from '@assets/illustrations/houseops_logo.svg';
import { useAuth } from '../src/shared/context/AuthContext';
import { ROUTES } from '../src/constants/routes';
import { STORAGE_KEYS } from '../src/constants/storageKeys';
import { getPostAuthRoute } from '@/shared/utils/postAuthRoutes';

export default function SplashScreen() {
  const { isAuthenticated, isReady, user } = useAuth();

  useEffect(() => {
    if (!isReady) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      if (cancelled) return;
      if (!isAuthenticated) {
        // The intro carousel is shown once; after that go straight to sign in.
        let seen = false;
        try {
          seen = (await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE)) === 'true';
        } catch {
          seen = false;
        }
        if (cancelled) return;
        router.replace(seen ? ROUTES.AUTH.LOGIN : ROUTES.ONBOARDING.ROOT);
        return;
      }

      // Was: a switch on user?.role that fell through to
      // ROUTES.MILITARY.HOME for a null/undefined role (the "default"
      // case). That's exactly why a user who signed up, verified OTP, and
      // never selected a role was landing inside the military home tab
      // instead of role-selection. getPostAuthRoute is the single shared
      // check for role + profileCompletedAt — also used by AuthGuard in
      // app/_layout.tsx — so this can't drift out of sync again.
      router.replace(getPostAuthRoute(user));
    }, 1200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [isReady, isAuthenticated, user]);

  return (
    <ScreenWrapper>
      <View className="flex-1 items-center justify-center">
        <Logo width={150} height={150} />
        <Text className="text-sm font-bold text-blue-600 tracking-[0.3em] mt-2">
          VERIFIED MILITARY RELOCATION
        </Text>
        <Text className="text-xl text-gray-500 mt-4 px-10 text-center">
          Helping Military Families Move With Confidence
        </Text>
      </View>
    </ScreenWrapper>
  );
}