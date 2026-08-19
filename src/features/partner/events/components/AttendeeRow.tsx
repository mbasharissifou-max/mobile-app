import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { EventAttendee } from '../types/event.types';
import StatusBadge from './StatusBadge';

function getInitials(name: string): string {
  return name
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function AttendeeRow({
  attendee,
  isLast,
}: {
  attendee: EventAttendee;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.row, !isLast && styles.rowBorder]}>
      {/* Avatar: 32x32 gradient circle with initials */}
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatar}
      >
        <Text style={styles.avatarText}>{getInitials(attendee.name)}</Text>
      </LinearGradient>

      <Text style={styles.name} numberOfLines={1}>{attendee.name}</Text>

      <StatusBadge label={attendee.status} />
    </View>
  );
}

const styles = StyleSheet.create({
  // Figma: padding 12 16, gap 12, height 57, border-bottom rgba(241,245,249,0.6)
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 57,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Figma: Inter 700, 12px / 16px, #FFFFFF
  avatarText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
  },
  // Figma: Inter 500, 13px / 20px, #314158
  name: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#314158',
  },
});