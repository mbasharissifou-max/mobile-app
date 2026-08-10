import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { MOCK_EVENTS } from '../constants/eventsData';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const event = MOCK_EVENTS.find((e) => e.id === id);

  if (!event) return <ScreenWrapper paddingHorizontal={20} safeTop><Text style={{ color: colors.textSecondary, marginTop: 40 }}>Not found</Text></ScreenWrapper>;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700', flex: 1 }}>{event.title}</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="calendar-outline" size={18} color={colors.primary} /><Text style={{ color: colors.textPrimary, fontSize: 14 }}>{event.date} · {event.time}</Text></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="location-outline" size={18} color={colors.primary} /><Text style={{ color: colors.textPrimary, fontSize: 14 }}>{event.location}</Text></View>
          <Text style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 20 }}>{event.description}</Text>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>{event.attendeeCount}/{event.maxAttendees} registered</Text>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}