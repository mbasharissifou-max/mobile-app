// src/shared/components/ui/EmptyState/EmptyState.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../Button';

interface EmptyStateProps { icon?: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string; actionLabel?: string; onAction?: () => void; }
export const EmptyState = ({ icon = 'search-outline', title, subtitle, actionLabel, onAction }: EmptyStateProps) => {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-5"><Ionicons name={icon} size={36} color="#163B73" /></View>
      <Text className="text-xl font-bold text-text-primary text-center mb-2">{title}</Text>
      {subtitle && <Text className="text-base text-text-secondary text-center leading-6">{subtitle}</Text>}
      {actionLabel && onAction && <View className="mt-6 w-48"><Button title={actionLabel} onPress={onAction} size="md" /></View>}
    </View>
  );
};