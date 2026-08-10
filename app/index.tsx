// app/index.tsx
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';
import Logo from '@assets/illustrations/houseops_logo.svg';
import { useAuth } from '../src/shared/context/AuthContext';
import { ROUTES } from '../src/constants/routes';
import { UserRole } from '../src/constants/enums';

export default function SplashScreen() {
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.replace(ROUTES.AUTH.LOGIN);
        return;
      }
      
      // Redirect to correct dashboard based on role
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
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, user]);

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