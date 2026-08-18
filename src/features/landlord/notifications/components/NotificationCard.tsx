import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { LandlordNotification } from '../types/notification.types';

const TYPE_ICONS: Record<LandlordNotification['type'], string> = {
  inquiry: 'person-add-outline',
  property: 'business-outline',
  verification: 'shield-checkmark-outline',
  payment: 'card-outline',
  message: 'chatbubble-outline',
};

interface Props {
  notification: LandlordNotification;
  onPress: () => void;
}

export default function NotificationCard({ notification, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.card, notification.isRead && { opacity: 0.78 }]}>
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: colors.surfaceAlt }]}>
          <Ionicons name={TYPE_ICONS[notification.type] as any} size={18} color={colors.textPrimary} />
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.title} numberOfLines={1}>{notification.title}</Text>
            <Text style={styles.time}>{notification.timestamp}</Text>
          </View>

          <Text style={styles.desc} numberOfLines={2}>{notification.description}</Text>
        </View>

        {!notification.isRead && <View style={styles.dot} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
    borderRadius: 20,
    backgroundColor: colors.surfaceWarm,
    borderLeftWidth: 3.52,
    borderLeftColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
  desc: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 20,
  },
  time: {
    color: colors.textMuted,
    fontSize: 11,
    marginLeft: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 4,
  },
});