import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import { type Announcement } from './announcementsApi';
import { useAnnouncements, isHighPriority, formatAnnouncementDate } from './useAnnouncements';

const accentOf = (p: Announcement['priority']) =>
  p === 'urgent' ? '#EF4444' : p === 'high' ? '#F59E0B' : '#163B73';

function PriorityChip({ priority }: { priority: Announcement['priority'] }) {
  if (!isHighPriority(priority)) return null;
  const urgent = priority === 'urgent';
  return (
    <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999, backgroundColor: urgent ? '#FEE2E2' : '#FEF3C7' }}>
      <Text style={{ fontSize: 10, fontWeight: '700', color: urgent ? '#B91C1C' : '#B45309' }}>
        {urgent ? 'URGENT' : 'IMPORTANT'}
      </Text>
    </View>
  );
}

/** Shared full list + detail sheet, used by the military, landlord and provider flows. */
export default function AnnouncementsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { announcements, loading, error, refetch } = useAnnouncements();
  const { refreshControl } = usePullToRefresh(refetch);
  const [selected, setSelected] = useState<Announcement | null>(null);

  useEffect(() => {
    if (id) {
      const found = announcements.find((a) => a.id === id);
      if (found) setSelected(found);
    }
  }, [id, announcements]);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: insets.top + 12, paddingBottom: 12 }}>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="chevron-back" size={18} color="#163B73" />
        </Pressable>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#163B73' }}>Announcements</Text>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 48 }} color="#163B73" />
      ) : (
        <FlatList
          data={announcements}
          keyExtractor={(a) => a.id}
          refreshControl={refreshControl}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 110, flexGrow: 1 }}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => {
            const high = isHighPriority(item.priority);
            return (
              <Pressable
                onPress={() => setSelected(item)}
                style={{
                  backgroundColor: high ? '#FFFBEB' : '#FFFFFF',
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: high ? '#FDE68A' : '#F1F5F9',
                  borderLeftWidth: 4,
                  borderLeftColor: accentOf(item.priority),
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text numberOfLines={2} style={{ flex: 1, fontSize: 14, fontWeight: '700', color: '#163B73' }}>
                    {item.title}
                  </Text>
                  <PriorityChip priority={item.priority} />
                </View>
                <Text numberOfLines={3} style={{ fontSize: 13, color: '#62748E', marginTop: 6, lineHeight: 19 }}>
                  {item.body}
                </Text>
                <Text style={{ fontSize: 11, color: '#90A1B9', marginTop: 8 }}>{formatAnnouncementDate(item.publishedAt)}</Text>
              </Pressable>
            );
          }}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: 64, gap: 10 }}>
              <Ionicons name={error ? 'cloud-offline-outline' : 'megaphone-outline'} size={36} color="#90A1B9" />
              <Text style={{ color: '#90A1B9', textAlign: 'center' }}>
                {error ? 'Could not load announcements' : 'No announcements right now'}
              </Text>
            </View>
          }
        />
      )}

      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }} onPress={() => setSelected(null)}>
          <Pressable
            onPress={() => undefined}
            style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: insets.bottom + 24, maxHeight: '80%' }}
          >
            {selected ? (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <PriorityChip priority={selected.priority} />
                  <Text style={{ fontSize: 12, color: '#90A1B9' }}>{formatAnnouncementDate(selected.publishedAt)}</Text>
                </View>
                <Text style={{ fontSize: 20, fontWeight: '700', color: '#163B73' }}>{selected.title}</Text>
                <Text style={{ fontSize: 14, color: '#314158', marginTop: 12, lineHeight: 22 }}>{selected.body}</Text>
              </ScrollView>
            ) : null}
            <Pressable
              onPress={() => setSelected(null)}
              style={{ marginTop: 16, backgroundColor: '#163B73', borderRadius: 12, paddingVertical: 12, alignItems: 'center' }}
            >
              <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 15 }}>Close</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </ScreenWrapper>
  );
}
