import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

interface MessageItem {
  id: string;
  initials: string;
  name: string;
  preview: string;
  time: string;
  online?: boolean;
  unread?: number;
  route: string;
}

interface Props {
  messages?: MessageItem[];
}

export default function PartnerRecentMessages({ messages = [] }: Props) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      {messages.map((msg, i) => (
        <Pressable
          key={msg.id}
          onPress={() => router.push(msg.route as any)}
          style={({ pressed }) => [
            styles.msgRow,
            i < messages.length - 1 && styles.divider,
            pressed && styles.pressed,
          ]}
        >
          {/* Avatar with Online Dot */}
          <View style={styles.msgAvatarWrap}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.msgAvatar}
            >
              <Text style={styles.msgInitials}>{msg.initials}</Text>
            </LinearGradient>
            {msg.online && <View style={styles.onlineDot} />}
          </View>

          {/* Center Content: Name & Preview */}
          <View style={styles.contentCol}>
            <Text numberOfLines={1} style={styles.msgName}>
              {msg.name}
            </Text>
            <Text numberOfLines={1} style={styles.msgPreview}>
              {msg.preview}
            </Text>
          </View>

          {/* Right Meta Column: Time + Badge */}
          <View style={styles.rightCol}>
            <Text style={styles.msgTime}>{msg.time}</Text>
            {msg.unread ? (
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.badge}
              >
                <Text style={styles.badgeText}>{msg.unread}</Text>
              </LinearGradient>
            ) : (
              <View style={styles.badgePlaceholder} />
            )}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const CARD_SHADOW = {
  shadowColor: '#163B73',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.09,
  shadowRadius: 24,
  elevation: 4,
} as const;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.50)',
    ...CARD_SHADOW,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.60)',
  },
  msgRow: {
    height: 63.5,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  // Avatar Styling
  msgAvatarWrap: {
    width: 36,
    height: 36,
    position: 'relative',
  },
  msgAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  msgInitials: {
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
  },
  onlineDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    right: -1,
    bottom: -1,
    borderRadius: 6,
    backgroundColor: '#00C950',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  // Middle Column
  contentCol: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 4,
  },
  msgName: {
    fontSize: 13,
    lineHeight: 20,
    color: '#1D293D',
    fontFamily: 'Inter_700Bold',
  },
  msgPreview: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 16.5,
    color: '#62748E',
    fontFamily: 'Inter_400Regular',
  },

  // Right Side Metadata
  rightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 38.5,
  },
  msgTime: {
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
    fontFamily: 'Inter_400Regular',
  },
  badge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgePlaceholder: {
    height: 20,
  },
  badgeText: {
    fontSize: 9,
    lineHeight: 13.5,
    color: '#FFFFFF',
    fontFamily: 'Inter_900Black',
    textAlign: 'center',
  },

  pressed: {
    opacity: 0.7,
  },
});