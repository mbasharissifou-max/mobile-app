import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { LandlordNotification } from '../types/notification.types';
import NotificationCard from './NotificationCard';

interface Props {
  title: string;
  notifications: LandlordNotification[];
  onMarkRead: (id: string) => void;
}

export default function NotificationSection({ title, notifications, onMarkRead }: Props) {
  const router = useRouter();
  if (notifications.length === 0) return null;
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 12, color: colors.textMuted, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.6 }}>{title}</Text>
      {notifications.map((n) => (
        <NotificationCard
          key={n.id}
          notification={n}
          onPress={() => {
            onMarkRead(n.id);
            if (n.route) router.push(n.route as any);
          }}
        />
      ))}
    </View>
  );
}