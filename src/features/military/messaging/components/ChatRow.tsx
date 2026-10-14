// src/features/military/messaging/components/ChatRow.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { Conversation } from '../types/messaging.types';
import LastMessagePreview from '@/features/messaging/components/LastMessagePreview';

interface ChatRowProps {
  conversation: Conversation;
  onPress: () => void;
}

const ROLE_GRADIENTS: Record<string, [string, string]> = {
  landlord: ['#00BC7D', '#009689'],
  base_partner: ['#4F39F6', '#163B73'],
  support: ['#FFB900', '#FE9A00'],
  military_family: ['#62748E', '#314158'],
};

const ROLE_BADGE_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  landlord: { bg: '#ECFDF5', border: '#A4F4CF', text: '#007A55' },
  base_partner: { bg: '#EFF6FF', border: '#BEDBFF', text: '#1447E6' },
  support: { bg: '#FFFBEB', border: '#FEE685', text: '#BB4D00' },
  military_family: { bg: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
};

const ROLE_LABELS: Record<string, string> = {
  landlord: 'Landlord',
  base_partner: 'Base Partner',
  support: 'Support',
  military_family: 'Military',
};

export function ChatRow({ conversation, onPress }: ChatRowProps) {
  const { participant, lastMessage, lastMessageTime, unreadCount } = conversation;

  const initials = participant.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const gradient = ROLE_GRADIENTS[participant.role] || ROLE_GRADIENTS.military_family;
  const badgeStyle = ROLE_BADGE_STYLES[participant.role] || ROLE_BADGE_STYLES.military_family;
  const roleLabel = ROLE_LABELS[participant.role] || '';

  return (
    <Pressable style={styles.row} onPress={onPress}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{initials}</Text>
        </LinearGradient>
        {participant.isOnline && <View style={styles.onlineDot} />}
      </View>

      {/* Center Content */}
      <View style={styles.center}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {participant.name}
          </Text>
          
          {/* Verified Icon */}
          {participant.role !== 'military_family' && (
            <Ionicons name="shield-checkmark" size={13} color="#275DAD" style={styles.verifiedIcon} />
          )}
          
          {/* Role Badge */}
          {roleLabel ? (
            <View style={[
              styles.roleBadge, 
              { backgroundColor: badgeStyle.bg, borderColor: badgeStyle.border }
            ]}>
              <Text style={[styles.roleBadgeText, { color: badgeStyle.text }]}>
                {roleLabel}
              </Text>
            </View>
          ) : null}
        </View>
        
        <Text style={styles.preview} numberOfLines={1}>
          <LastMessagePreview conversationId={conversation.id} text={lastMessage} />
        </Text>
      </View>

      {/* Right Side */}
      <View style={styles.right}>
        <Text style={styles.time}>{lastMessageTime}</Text>
        {unreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.unreadGradient}
            >
              <Text style={styles.unreadText}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </Text>
            </LinearGradient>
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
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    position: 'relative',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatarText: {
    fontSize: 16.5,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#0D1B2E',
    flexShrink: 1,
  },
  verifiedIcon: {
    flexShrink: 0,
  },
  roleBadge: {
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    flexShrink: 0,
  },
  roleBadgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
  },
  preview: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6B7A99',
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  time: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: '#A0AABE',
  },
  unreadBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadGradient: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  unreadText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});