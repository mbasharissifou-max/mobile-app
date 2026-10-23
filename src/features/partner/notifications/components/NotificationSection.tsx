import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../../../shared/theme';
import { PartnerNotification } from '../types/notification.types';
import NotificationCard from './NotificationCard';
interface Props {
  title: string;
  notifications: PartnerNotification[];
  onOpen: (notification: PartnerNotification) => void;
}
export default function NotificationSection({ title, notifications, onOpen }: Props) {
  if (notifications.length === 0) return null;
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 14, color: colors.textSecondary, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase' as const }}>{title}</Text>
      {notifications.map((n) => (
        <NotificationCard key={n.id} notification={n} onPress={() => onOpen(n)} />
      ))}
    </View>
  );
}
