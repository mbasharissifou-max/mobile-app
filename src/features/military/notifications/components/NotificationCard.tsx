import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { NotificationItem } from '../types/notification.types';
import { colors } from '@/shared/theme/colors';

interface NotificationCardProps {
  notification: NotificationItem;
  onPress?: () => void;
  onMarkRead?: (id: string) => void;
}

export const NotificationCard = ({ notification, onPress, onMarkRead }: NotificationCardProps) => {
  return (
    <Pressable
      onPress={() => {
        onMarkRead?.(notification.id);
        onPress?.();
      }}
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 16,
        gap: 12,
        borderRadius: 20,
        backgroundColor: colors.surfaceWarm,
        borderColor: colors.primary,
        borderLeftWidth: 3.52,
        borderLeftColor: colors.primary,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 32,
        marginBottom: 12,
      }}
    >
      {/* Emoji Icon Container */}
      <View style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: colors.surfaceAlt, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 20 }}>{notification.icon}</Text>
      </View>

      {/* Text Content */}
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: colors.textPrimary, flex: 1 }} numberOfLines={1}>
            {notification.title}
          </Text>
          <Text style={{ fontSize: 11, color: colors.textMuted, marginLeft: 8 }}>
            {notification.time}
          </Text>
        </View>
        <Text style={{ fontSize: 12, color: colors.textSecondary, lineHeight: 20 }} numberOfLines={2}>
          {notification.description}
        </Text>
      </View>

      {/* Unread Indicator Dot */}
      {notification.isNew && (
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, marginTop: 4 }} />
      )}
    </Pressable>
  );
};