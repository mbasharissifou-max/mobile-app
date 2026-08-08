import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../shared/theme';

interface SocialButtonProps {
  title: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

export const SocialButton = ({ title, iconName, onPress }: SocialButtonProps) => (
  <Pressable
    onPress={onPress}
    className="flex-row items-center justify-center gap-3 h-14 rounded-2xl border-[1.18px] border-border bg-surface w-full"
  >
    <Ionicons name={iconName} size={20} color={colors.primary} />
    <Text className="text-base font-semibold text-text-primary">{title}</Text>
  </Pressable>
);
