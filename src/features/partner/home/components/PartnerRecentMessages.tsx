import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { PartnerMessage } from '../types/partner.types';

interface Props { messages: PartnerMessage[]; }

export default function PartnerRecentMessages({ messages }: Props) {
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      {/* Section Header */}
      <Text style={styles.sectionTitle}>RECENT MESSAGES</Text>

      {/* Card */}
      <View style={styles.card}>
        {messages.map((msg, i) => (
          <Pressable
            key={msg.id}
            onPress={() => router.push(`/(partner)/messages/${msg.id}` as any)}
            style={[
              styles.row,
              i < messages.length - 1 && styles.rowDivider,
            ]}
          >
            {/* Avatar with online dot */}
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar}>
                <Text style={styles.initials}>{msg.initials}</Text>
              </View>
              {msg.isOnline && <View style={styles.onlineDot} />}
            </View>

            {/* Name + time / preview */}
            <View style={styles.contentCol}>
              <View style={styles.nameRow}>
                <Text style={styles.sender} numberOfLines={1}>{msg.sender}</Text>
                <Text style={styles.time}>{msg.time}</Text>
              </View>
              <Text style={styles.preview} numberOfLines={1}>{msg.preview}</Text>
            </View>

            {/* Unread badge */}
            {!!msg.unreadCount && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{msg.unreadCount}</Text>
              </View>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const AVATAR_SIZE = 36;
const PRIMARY_GRADIENT_START = '#163B73';
const PRIMARY_GRADIENT_END = '#275DAD';

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'Inter',
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.3,
    color: '#163B73',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
    overflow: 'visible',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },

  // Avatar
  avatarWrapper: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    position: 'relative',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,          // fully circular
    // LinearGradient not supported in StyleSheet — use inline below
    backgroundColor: PRIMARY_GRADIENT_START, // fallback; see note
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontFamily: 'Inter',
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
  },
  onlineDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00C950',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    left: 24,   // bottom-right of 36px avatar
    top: 24,
  },

  // Content
  contentCol: {
    flex: 1,
    gap: 0,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 20,
  },
  sender: {
    fontFamily: 'Inter',
    fontWeight: '700',
    fontSize: 13,
    lineHeight: 20,
    color: '#1D293D',
    flexShrink: 1,
  },
  time: {
    fontFamily: 'Inter',
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
    marginLeft: 4,
  },
  preview: {
    fontFamily: 'Inter',
    fontWeight: '400',
    fontSize: 11,
    lineHeight: 16,
    color: '#62748E',
    marginTop: 2,
  },

  // Unread badge
  badge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#163B73', // fallback; gradient via LinearGradient if needed
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontFamily: 'Inter',
    fontWeight: '900',
    fontSize: 9,
    lineHeight: 14,
    color: '#FFFFFF',
  },
});