import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { NotificationCard } from './NotificationCard';
import { NotificationSectionData } from '../types/notification.types';
import { colors } from '@/shared/theme/colors';

export const NotificationSection = ({
  section,
  onMarkRead,
}: {
  section: NotificationSectionData;
  onMarkRead?: (id: string) => void;
}) => {
  const router = useRouter();
  return (
  <View style={{ marginBottom: 16 }}>
    <Text style={{ fontSize: 12, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 12 }}>
      {section.title}
    </Text>
    {section.data.map((notification) => (
      <NotificationCard
        key={notification.id}
        notification={notification}
        onMarkRead={onMarkRead}
        onPress={() => {
          if (notification.route) router.push(notification.route as any);
        }}
      />
    ))}
  </View>
  );
};