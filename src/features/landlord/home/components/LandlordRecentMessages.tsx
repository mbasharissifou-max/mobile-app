import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';

export default function LandlordRecentMessages() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { recentMessages } = useLandlordDashboard();

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={[styles.sectionTitle, { fontSize: 16 * scale }]}>Latest Messages</Text>
        <Pressable onPress={() => router.push('/(landlord)/messages' as any)}>
          <Text style={[styles.seeAll, { fontSize: 13 * scale }]}>See All</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        {recentMessages.map((msg, index) => (
          <React.Fragment key={msg.id}>
            <Pressable
              onPress={() => router.push(`/(landlord)/messages/${msg.id}` as any)}
              style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 * scale }}
            >
              <View
                style={[
                  styles.avatar,
                  { width: 48 * scale, height: 48 * scale, borderRadius: 16 * scale },
                ]}
              >
                <Text style={[styles.initials, { fontSize: 16 * scale }]}>{msg.initials}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 12 * scale }}>
                <Text style={[styles.sender, { fontSize: 14 * scale }]}>{msg.sender}</Text>
                <Text style={[styles.preview, { fontSize: 12 * scale }]} numberOfLines={1}>{msg.preview}</Text>
              </View>
              <View style={{ alignItems: 'flex-end', marginLeft: 8 }}>
                <Text style={[styles.time, { fontSize: 11 * scale }]}>{msg.time}</Text>
                {msg.unreadCount ? (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{msg.unreadCount}</Text>
                  </View>
                ) : null}
              </View>
            </Pressable>
            {index < recentMessages.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 16,
  },
  avatar: {
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sender: {
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: 2,
  },
  preview: {
    color: colors.textSecondary,
  },
  time: {
    color: colors.textMuted,
  },
  unreadBadge: {
    backgroundColor: colors.error,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.mutedBg,
  },
});