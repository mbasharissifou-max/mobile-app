import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { PartnerMessage } from '../types/partner.types';

interface Props { messages: PartnerMessage[]; }

export default function PartnerRecentMessages({ messages }: Props) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={[styles.sectionTitle, { fontSize: 16 * scale }]}>Recent Messages</Text>
        <Pressable onPress={() => router.push('/(partner)/messages' as any)}>
          <Text style={[styles.seeAll, { fontSize: 13 * scale }]}>See All</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        {messages.map((msg, i) => (
          <Pressable
            key={msg.id}
            onPress={() => router.push(`/(partner)/messages/${msg.id}` as any)}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 * scale, borderBottomWidth: i < messages.length - 1 ? 1 : 0, borderBottomColor: colors.mutedBg, gap: 10 }}
          >
            <View style={[styles.avatar, { width: 44 * scale, height: 44 * scale, borderRadius: 14 * scale }]}>
              <Text style={[styles.initials, { fontSize: 14 * scale }]}>{msg.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sender, { fontSize: 14 * scale }]}>{msg.sender}</Text>
              <Text style={[styles.preview, { fontSize: 12 * scale }]} numberOfLines={1}>{msg.preview}</Text>
            </View>
            <Text style={[styles.time, { fontSize: 11 * scale }]}>{msg.time}</Text>
            {msg.isOnline && <View style={styles.onlineDot} />}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: colors.textPrimary, fontWeight: '700' },
  seeAll: { color: colors.primary, fontWeight: '600' },
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 14 },
  avatar: { backgroundColor: colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '700' },
  sender: { color: colors.textPrimary, fontWeight: '600', marginBottom: 2 },
  preview: { color: colors.textSecondary },
  time: { color: colors.textMuted },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
});