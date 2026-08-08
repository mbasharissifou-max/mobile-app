import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { colors } from '@/shared/theme/colors';

interface QuickActionRowProps {
  onAddProperty: () => void;
  onAnalytics: () => void;
  onInquiries: () => void;
  onMessages: () => void;
}

const ACTIONS = [
  { id: 'add', icon: 'add-outline', label: 'Add Property', color: '#3B82F6' },
  { id: 'analytics', icon: 'bar-chart-outline', label: 'Analytics', color: '#8B5CF6' },
  { id: 'inquiries', icon: 'people-outline', label: 'Inquiries', color: '#22C55E' },
  { id: 'messages', icon: 'chatbubble-outline', label: 'Messages', color: '#F59E0B' },
];

export function QuickActionRow({
  onAddProperty,
  onAnalytics,
  onInquiries,
  onMessages,
}: QuickActionRowProps) {
  const handlers: Record<string, () => void> = {
    add: onAddProperty,
    analytics: onAnalytics,
    inquiries: onInquiries,
    messages: onMessages,
  };

  return (
    <View style={styles.row}>
      {ACTIONS.map((action) => (
        <Pressable
          key={action.id}
          style={styles.button}
          onPress={handlers[action.id]}
        >
          <View style={[styles.iconCircle, { backgroundColor: action.color }]}>
            <Ionicons name={action.icon as any} size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.label}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    textAlign: 'center',
  },
});