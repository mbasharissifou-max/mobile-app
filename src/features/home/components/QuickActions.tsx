import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/dashboardData';
import { SectionHeader } from '../../../shared/components/layout/SectionHeader';
import { IoniconName } from '../types/home.types';

const ActionButton = ({
  title,
  icon,
  gradient,
  isYellow,
  route,
}: {
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  isYellow?: boolean;
  route?: string;
}) => (
  <Pressable
    className="items-center"
    style={{ width: '30%' }}
    onPress={() => route && router.push(route as any)}
  >
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="w-14 h-14 rounded-2xl items-center justify-center mb-2"
    >
      <Ionicons name={icon} size={24} color={isYellow ? '#163B73' : '#FFFFFF'} />
    </LinearGradient>
    <Text className="text-xs font-medium text-text-secondary text-center" numberOfLines={2}>
      {title}
    </Text>
  </Pressable>
);

export const QuickActions = () => (
  <View className="mb-6">
    <SectionHeader title="Quick Actions" />
    <View className="flex-row flex-wrap gap-y-4 px-5" style={{ justifyContent: 'space-between' }}>
      {QUICK_ACTIONS.map((action) => (
        <ActionButton key={action.id} {...action} />
      ))}
    </View>
  </View>
);