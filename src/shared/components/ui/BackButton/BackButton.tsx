import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '../../../theme';

interface BackButtonProps {
  onPress?: () => void;
}

export const BackButton = ({ onPress }: BackButtonProps) => (
  <Pressable 
    onPress={onPress || (() => router.back())} 
    className="w-10 h-10 rounded-xl bg-white items-center justify-center"
    style={{
      shadowColor: '#000',
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    }}
  >
    <Ionicons name="arrow-back" size={20} color={colors.primary} />
  </Pressable>
);