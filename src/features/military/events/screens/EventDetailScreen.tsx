import React from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '../../../../shared/hooks/usePullToRefresh';
import { useToast } from '../../../../shared/hooks/useToast';
import { extractErrorMessage } from '../../../../shared/utils/apiError';
import { useEventDetail } from '../hooks/useEvents';

export default function EventDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { event, loading, notFound, busy, join, leave, refetch } = useEventDetail(String(id ?? ''));
  const { refreshControl } = usePullToRefresh(refetch);

  const toggle = async () => {
    if (!event) return;
    try {
      if (event.going) {
        await leave();
        toast.success('RSVP cancelled', 'You are no longer registered.');
      } else {
        await join();
        toast.success("You're going!", 'The organizer has been notified.');
      }
    } catch (e) {
      toast.error('Could not update RSVP', extractErrorMessage(e, 'Please try again.'));
    }
  };

  const header = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: insets.top + 12, paddingBottom: 12 }}>
      <Pressable
        onPress={() => router.back()}
        style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
      >
        <Ionicons name="chevron-back" size={18} color="#163B73" />
      </Pressable>
      <Text style={{ fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>Event</Text>
    </View>
  );

  if (loading || !event) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
        {header}
        {loading ? (
          <ActivityIndicator style={{ marginTop: 48 }} color="#163B73" />
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 48, color: '#90A1B9', fontFamily: 'Inter_500Medium' }}>
            {notFound ? 'This event is no longer available.' : 'Event not found.'}
          </Text>
        )}
      </ScreenWrapper>
    );
  }

  const capacity =
    event.maxParticipants !== null
      ? `${event.attendeeCount} / ${event.maxParticipants} going`
      : `${event.attendeeCount} going`;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {header}
      <ScrollView
        refreshControl={refreshControl}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 32, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {event.coverUrl ? (
          <Image source={{ uri: event.coverUrl }} style={{ width: '100%', height: 180, borderRadius: 16 }} resizeMode="cover" />
        ) : null}
        <Text style={{ fontSize: 20, fontFamily: 'Inter_700Bold', color: '#1D293D' }}>{event.title}</Text>
        <Text style={{ fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#275DAD' }}>
          {event.dateLabel} · {event.timeLabel}
        </Text>
        {event.location ? (
          <Text style={{ fontSize: 13, fontFamily: 'Inter_400Regular', color: '#45556C' }}>{event.location}</Text>
        ) : null}
        {!event.isAnnouncement ? (
          <Text style={{ fontSize: 12, fontFamily: 'Inter_500Medium', color: '#90A1B9' }}>{capacity}</Text>
        ) : null}
        {event.description ? (
          <Text style={{ fontSize: 13, lineHeight: 20, fontFamily: 'Inter_400Regular', color: '#1D293D' }}>
            {event.description}
          </Text>
        ) : null}

        {!event.isAnnouncement ? (
          <Pressable
            onPress={toggle}
            disabled={busy || event.isFull}
            style={{
              marginTop: 8,
              minHeight: 48,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: event.going ? '#FFFFFF' : event.isFull ? '#CBD5E1' : '#163B73',
              borderWidth: event.going ? 1 : 0,
              borderColor: '#CBD5E1',
            }}
          >
            {busy ? (
              <ActivityIndicator color={event.going ? '#163B73' : '#FFFFFF'} />
            ) : (
              <Text style={{ fontSize: 14, fontFamily: 'Inter_700Bold', color: event.going ? '#163B73' : '#FFFFFF' }}>
                {event.going ? 'Cancel RSVP' : event.isFull ? 'Event is full' : 'RSVP'}
              </Text>
            )}
          </Pressable>
        ) : null}
      </ScrollView>
    </ScreenWrapper>
  );
}
