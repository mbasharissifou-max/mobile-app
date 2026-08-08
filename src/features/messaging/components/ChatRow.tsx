import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { Conversation } from '../types/messaging.types';

interface ChatRowProps {
  conversation: Conversation;
  onPress: () => void;
}

const ROLE_COLORS: Record<string, string> = {
  landlord: colors.primary,
  base_partner: '#22C55E',
  support: '#8B5CF6',
  tenant: colors.primary,
};

const ROLE_LABELS: Record<string, string> = {
  landlord: 'Landlord',
  base_partner: 'Base Partner',
  support: 'Support',
  tenant: 'Tenant',
};

export function ChatRow({ conversation, onPress }: ChatRowProps) {
  const { participant, lastMessage, lastMessageTime, unreadCount } = conversation;

  const initials = participant.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const roleColor = ROLE_COLORS[participant.role] || colors.primary;
  const roleLabel = ROLE_LABELS[participant.role] || '';

  return (
    <Pressable style={styles.row} onPress={onPress}>
      {/* Avatar */}
      <View style={[styles.avatar, { backgroundColor: roleColor }]}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      {/* Center Content */}
      <View style={styles.center}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {participant.name}
          </Text>
          <View style={[styles.roleBadge, { backgroundColor: roleColor }]}>
            <Text style={styles.roleBadgeText}>{roleLabel}</Text>
          </View>
        </View>
        <Text style={styles.preview} numberOfLines={1}>
          {lastMessage}
        </Text>
      </View>

      {/* Right Side */}
      <View style={styles.right}>
        <Text style={styles.time}>{lastMessageTime}</Text>
        {unreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  center: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    flex: 1,
  },
  roleBadge: {
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  roleBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  preview: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
    minWidth: 44,
  },
  time: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  unreadText: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});