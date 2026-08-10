// src/features/auth/components/AuthHeader.tsx
import React from 'react';
import { View, Text } from 'react-native';
// FIX: Standardized import path
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  centered?: boolean;
}

export const AuthHeader = ({
  title,
  subtitle,
  showBack = false,
  centered = false,
}: AuthHeaderProps) => (
  <View className={`mb-6 ${centered ? 'items-center' : ''}`}>
    {showBack && (
      <View className="mb-4">
        <BackButton />
      </View>
    )}
    <Text className={`text-2xl font-bold text-text-primary ${centered ? 'text-center' : ''}`}>
      {title}
    </Text>
    {subtitle && (
      <Text className={`text-sm text-text-secondary mt-1 ${centered ? 'text-center' : ''}`}>
        {subtitle}
      </Text>
    )}
  </View>
);