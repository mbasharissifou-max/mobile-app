// src/shared/components/layout/SectionHeader.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';

interface SectionHeaderProps { title: string; actionLabel?: string; onAction?: () => void; }
export const SectionHeader = ({ title, actionLabel, onAction }: SectionHeaderProps) => (
  <View className="flex-row justify-between items-center mb-3 px-5">
    <Text className="text-lg font-bold text-text-primary">{title}</Text>
    {actionLabel && onAction && <Pressable onPress={onAction}><Text className="text-sm font-semibold text-primary-light">{actionLabel}</Text></Pressable>}
  </View>
);