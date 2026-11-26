import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAnnouncements, isHighPriority, formatAnnouncementDate } from './useAnnouncements';

interface Props {
  /** Route of the full announcements screen for the current flow. */
  seeAllRoute: string;
}

/** Home-tab card: 3 most recent announcements. Renders nothing when empty. */
export function AnnouncementsCard({ seeAllRoute }: Props) {
  const router = useRouter();
  const { announcements } = useAnnouncements(3);
  if (announcements.length === 0) return null;

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '700', color: '#163B73' }}>Announcements</Text>
        <Pressable onPress={() => router.push(seeAllRoute as never)} hitSlop={8}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: '#275DAD' }}>See all</Text>
        </Pressable>
      </View>

      <View style={{ gap: 10 }}>
        {announcements.map((a) => {
          const high = isHighPriority(a.priority);
          const accent = a.priority === 'urgent' ? '#EF4444' : a.priority === 'high' ? '#F59E0B' : '#163B73';
          return (
            <Pressable
              key={a.id}
              onPress={() => router.push({ pathname: seeAllRoute, params: { id: a.id } } as never)}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 10,
                backgroundColor: high ? '#FFFBEB' : '#FFFFFF',
                borderRadius: 16,
                borderWidth: 1,
                borderColor: high ? '#FDE68A' : '#F1F5F9',
                borderLeftWidth: 4,
                borderLeftColor: accent,
                padding: 14,
              }}
            >
              <Ionicons name={high ? 'alert-circle' : 'megaphone-outline'} size={20} color={accent} />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '700', color: '#163B73' }}>
                  {a.title}
                </Text>
                <Text numberOfLines={2} style={{ fontSize: 12, color: '#62748E', marginTop: 2, lineHeight: 17 }}>
                  {a.body}
                </Text>
                <Text style={{ fontSize: 11, color: '#90A1B9', marginTop: 4 }}>
                  {formatAnnouncementDate(a.publishedAt)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
