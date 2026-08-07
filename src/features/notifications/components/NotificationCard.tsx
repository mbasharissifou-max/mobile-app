import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Notification } from '../types/notification.types';

interface NotificationCardProps {
  notification: Notification;
  onPress?: () => void;
}

export const NotificationCard = ({ notification, onPress }: NotificationCardProps) => (
  <Pressable
    onPress={onPress}
    className={`flex-row items-start gap-3 p-4 rounded-2xl mb-2 border ${
      notification.isNew ? 'bg-primary/5 border-primary/20' : 'bg-surface border-border'
    }`}
  >
    <View className="w-10 h-10 rounded-full bg-surfaceAlt items-center justify-center">
      <Text style={{ fontSize: 20 }}>{notification.icon}</Text>
    </View>
    <View className="flex-1">
      <View className="flex-row items-center justify-between mb-0.5">
        <Text className="text-sm font-bold text-text-primary flex-1 mr-2" numberOfLines={1}>
          {notification.title}
        </Text>
        <Text className="text-xs text-text-muted">{notification.time}</Text>
      </View>
      <Text className="text-sm text-text-secondary leading-5" numberOfLines={2}>
        {notification.description}
      </Text>
    </View>
    {notification.isNew && <View className="w-2 h-2 rounded-full bg-primary mt-1" />}
  </Pressable>
);