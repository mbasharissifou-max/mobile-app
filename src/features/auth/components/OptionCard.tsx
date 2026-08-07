import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface OptionCardProps {
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
  isSelected: boolean;
  onPress: () => void;
}

export const OptionCard = ({
  title,
  subtitle,
  iconName,
  isSelected,
  onPress,
}: OptionCardProps) => (
  <Pressable
    onPress={onPress}
    className={`w-full p-5 rounded-2xl border-2 mb-3 flex-row items-center gap-4 ${
      isSelected ? 'border-primary bg-primary/5' : 'border-border bg-surface'
    }`}
  >
    <View className={`w-12 h-12 rounded-xl items-center justify-center ${isSelected ? 'bg-primary' : 'bg-surfaceAlt'}`}>
      <Ionicons name={iconName} size={22} color={isSelected ? '#FFFFFF' : '#163B73'} />
    </View>
    <View className="flex-1">
      <Text className={`text-base font-bold ${isSelected ? 'text-primary' : 'text-text-primary'}`}>
        {title}
      </Text>
      <Text className="text-sm text-text-secondary mt-0.5" numberOfLines={2}>
        {subtitle}
      </Text>
    </View>
    {isSelected && <Ionicons name="checkmark-circle" size={22} color="#163B73" />}
  </Pressable>
);