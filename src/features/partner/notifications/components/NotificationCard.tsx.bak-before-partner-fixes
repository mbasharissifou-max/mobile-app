import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';  // Fix 1: `vector(icons` → `vector-icons`
import { colors } from '../../../../shared/theme';
import { PartnerNotification } from '../types/notification.types';

const TYPE_ICONS: Record<PartnerNotification['type'], string> = {
  report: 'flag-outline',
  event: 'calendar-outline',
  job: 'briefcase-outline',
  resource: 'grid-outline',
  message: 'chatbubble-outline',
};

interface Props {
  notification: PartnerNotification;
  onPress: () => void;
}

export default function NotificationCard({ notification, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.card, notification.isRead && { opacity: 0.7 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <View style={[styles.iconBox, { backgroundColor: notification.isRead ? colors.mutedBg : colors.primaryLight }]}>
          <Ionicons name={TYPE_ICONS[notification.type] as any} size={18} color={notification.isRead ? colors.textMuted : '#FFFFFF'} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{notification.title}</Text>  {/* Fix 2: removed stray `7` */}
          <Text style={styles.desc} numberOfLines={2}>{notification.description}</Text>
          <Text style={styles.time}>{notification.timestamp}</Text>
        </View>
        {!notification.isRead && <View style={styles.dot} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg },
  iconBox: { width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  title: { color: colors.textPrimary, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  desc: { color: colors.textSecondary, fontSize: 13, marginBottom: 4 },
  time: { color: colors.textMuted, fontSize: 11 },  // Fix 3: removed `time?` duplicate key garbage
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, marginTop: 4 },
});