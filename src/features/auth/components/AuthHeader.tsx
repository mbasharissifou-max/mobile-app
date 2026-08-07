import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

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
      <Pressable onPress={() => router.back()} className="mb-4">
        <Ionicons name="arrow-back" size={24} color="#163B73" />
      </Pressable>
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