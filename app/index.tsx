import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';
import Logo from '@assets/illustrations/houseops_logo.svg';
import { useAuth } from '../src/shared/context/AuthContext';
import { ROUTES } from '../src/constants/routes';
import { getPostAuthRoute } from '@/shared/utils/postAuthRoutes';

export default function SplashScreen() {
  const { isAuthenticated, isReady, user } = useAuth();

  useEffect(() => {
    if (!isReady) return;

    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.replace(ROUTES.ONBOARDING.ROOT);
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
    }, 3000);

    return () => clearTimeout(timer);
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