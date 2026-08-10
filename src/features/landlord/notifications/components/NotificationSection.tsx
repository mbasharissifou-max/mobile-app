import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { colors } from '../../../../shared/theme';
import { LandlordNotification } from '../types/notification.types';
import NotificationCard from './NotificationCard';

interface Props {
  title: string;
  notifications: LandlordNotification[];
  onMarkRead: (id: string) => void;
}

export default function NotificationSection({ title, notifications, onMarkRead }: Props) {
  if (notifications.length === 0) return null;
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 14, color: colors.textSecondary, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase' as const }}>{title}</Text>
      {notifications.map((n) => (
        <NotificationCard key={n.id} notification={n} onPress={() => onMarkRead(n.id)} />
      ))}
    </View>
  );
}