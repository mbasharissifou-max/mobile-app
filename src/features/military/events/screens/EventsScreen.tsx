import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '../../../../shared/hooks/usePullToRefresh';
import { useUpcomingEvents, type CommunityEventView } from '../hooks/useEvents';
import { useDestination } from '../../destination/useDestination';

function EventRow({ event, onPress }: { event: CommunityEventView; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#F1F5F9' }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text numberOfLines={2} style={{ flex: 1, fontSize: 14, fontFamily: 'Inter_700Bold', color: '#163B73' }}>
          {event.title}
        </Text>
        {event.going ? (
          <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999, backgroundColor: '#DCFCE7' }}>
            <Text style={{ fontSize: 10, fontFamily: 'Inter_700Bold', color: '#15803D' }}>Going</Text>
          </View>
        ) : event.isFull ? (
          <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999, backgroundColor: '#FEE2E2' }}>
            <Text style={{ fontSize: 10, fontFamily: 'Inter_700Bold', color: '#B91C1C' }}>Full</Text>
          </View>
        ) : null}
      </View>
      <Text style={{ fontSize: 12, fontFamily: 'Inter_500Medium', color: '#275DAD', marginTop: 6 }}>
        {event.dateLabel} · {event.timeLabel}
      </Text>
      {event.location ? (
        <Text numberOfLines={1} style={{ fontSize: 12, fontFamily: 'Inter_400Regular', color: '#62748E', marginTop: 4 }}>
          {event.location}
        </Text>
      ) : null}
    </Pressable>
  );
}

export default function EventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const destination = useDestination();
  // Destination-first: events near the destination city, unless widened.
  const [anywhere, setAnywhere] = useState(false);
  const nearDestination = !!destination.city && !anywhere;
  const { events, loading, error, refetch } = useUpcomingEvents(nearDestination ? destination.city : undefined);
  const { refreshControl } = usePullToRefresh(refetch);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: insets.top + 12, paddingBottom: 12 }}>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="chevron-back" size={18} color="#163B73" />
        </Pressable>
        <Text style={{ fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>Community Events</Text>
      </View>

      {destination.city ? (
        <Pressable
          onPress={() => setAnywhere(nearDestination)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, marginBottom: 12, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, backgroundColor: 'rgba(22, 59, 115, 0.07)' }}
        >
          <Ionicons name={nearDestination ? 'flag' : 'globe-outline'} size={16} color="#163B73" />
          <Text numberOfLines={1} style={{ flex: 1, fontSize: 13, fontFamily: 'Inter_500Medium', color: '#163B73' }}>
            {nearDestination ? `Events near ${destination.city}` : 'Events in all areas'}
          </Text>
          <Text style={{ fontSize: 12, fontFamily: 'Inter_600SemiBold', color: '#275DAD' }}>
            {nearDestination ? 'Show all' : 'Near my destination'}
          </Text>
        </Pressable>
      ) : null}

      {loading ? (
        <ActivityIndicator style={{ marginTop: 48 }} color="#163B73" />
      ) : error ? (
        <View style={{ alignItems: 'center', marginTop: 64, gap: 10 }}>
          <Ionicons name="cloud-offline-outline" size={36} color="#90A1B9" />
          <Text style={{ color: '#62748E', fontFamily: 'Inter_500Medium' }}>Could not load events</Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: '#275DAD', fontFamily: 'Inter_600SemiBold' }}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(e) => e.id}
          refreshControl={refreshControl}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 32, flexGrow: 1 }}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => (
            <EventRow event={item} onPress={() => router.push(`/(military)/events/${item.id}` as any)} />
          )}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: 64, gap: 10 }}>
              <Ionicons name="calendar-outline" size={36} color="#90A1B9" />
              <Text style={{ color: '#90A1B9', fontFamily: 'Inter_400Regular', textAlign: 'center' }}>
                {nearDestination ? `No upcoming events near ${destination.city}. Try showing all.` : 'No upcoming events right now'}
              </Text>
            </View>
          }
        />
      )}
    </ScreenWrapper>
  );
}
