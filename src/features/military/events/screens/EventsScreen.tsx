import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '../../../../shared/hooks/usePullToRefresh';
import { useUpcomingEvents, type CommunityEventView } from '../hooks/useEvents';
import { useDestination } from '../../destination/useDestination';
import { ConfirmModal } from '../../../../shared/components/ui/ConfirmModal';
import { useToast } from '../../../../shared/hooks/useToast';
import { extractErrorMessage } from '../../../../shared/utils/apiError';
import {
  useDeleteEventMutation,
  useListMyEventsQuery,
  type ApiCommunityEvent,
} from '../services/militaryEventsApi';

const STATUS_STYLE = {
  pending: { label: 'Pending', color: '#B45309', bg: '#FEF3C7' },
  approved: { label: 'Approved', color: '#15803D', bg: '#DCFCE7' },
  rejected: { label: 'Rejected', color: '#B91C1C', bg: '#FEE2E2' },
} as const;

function MyEventRow({
  event,
  onEdit,
  onDelete,
  onOpen,
}: {
  event: ApiCommunityEvent;
  onEdit: () => void;
  onDelete: () => void;
  onOpen: () => void;
}) {
  const status = STATUS_STYLE[event.approvalStatus ?? 'pending'];
  const start = new Date(event.startsAt);
  const editable = event.approvalStatus !== 'approved';
  return (
    <Pressable
      onPress={event.approvalStatus === 'approved' ? onOpen : undefined}
      style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#F1F5F9' }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text numberOfLines={2} style={{ flex: 1, fontSize: 14, fontFamily: 'Inter_700Bold', color: '#163B73' }}>
          {event.title}
        </Text>
        <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999, backgroundColor: status.bg }}>
          <Text style={{ fontSize: 10, fontFamily: 'Inter_700Bold', color: status.color }}>{status.label}</Text>
        </View>
      </View>
      <Text style={{ fontSize: 12, fontFamily: 'Inter_500Medium', color: '#275DAD', marginTop: 6 }}>
        {start.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} ·{' '}
        {start.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
      </Text>
      {event.location ? (
        <Text numberOfLines={1} style={{ fontSize: 12, color: '#62748E', marginTop: 4 }}>
          {event.location}
        </Text>
      ) : null}
      {event.approvalStatus === 'rejected' && event.rejectionReason ? (
        <Text style={{ fontSize: 12, color: '#B91C1C', marginTop: 8, lineHeight: 17 }}>
          Reason: {event.rejectionReason}
        </Text>
      ) : null}
      {editable ? (
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
          <Pressable onPress={onEdit} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#EFF6FF' }}>
            <Ionicons name="create-outline" size={15} color="#1E3A8A" />
            <Text style={{ color: '#1E3A8A', fontFamily: 'Inter_600SemiBold', fontSize: 13 }}>Edit</Text>
          </Pressable>
          <Pressable onPress={onDelete} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#FEF2F2' }}>
            <Ionicons name="trash-outline" size={15} color="#B91C1C" />
            <Text style={{ color: '#B91C1C', fontFamily: 'Inter_600SemiBold', fontSize: 13 }}>Delete</Text>
          </Pressable>
        </View>
      ) : null}
    </Pressable>
  );
}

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
  const toast = useToast();
  const { tab: tabParam } = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<'upcoming' | 'mine'>(tabParam === 'mine' ? 'mine' : 'upcoming');
  React.useEffect(() => {
    if (tabParam === 'mine') setTab('mine');
  }, [tabParam]);
  const mine = useListMyEventsQuery();
  const [deleteEvent, { isLoading: deleting }] = useDeleteEventMutation();
  const [toDelete, setToDelete] = useState<ApiCommunityEvent | null>(null);
  const destination = useDestination();
  // Destination-first: events near the destination city, unless widened.
  const [anywhere, setAnywhere] = useState(false);
  const nearDestination = !!destination.city && !anywhere;
  const { events, loading, error, refetch } = useUpcomingEvents(nearDestination ? destination.city : undefined);
  const { refreshControl } = usePullToRefresh(tab === 'mine' ? async () => { await mine.refetch(); } : refetch);

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteEvent(toDelete.id).unwrap();
      toast.success('Event deleted');
    } catch (e) {
      toast.error('Could not delete', extractErrorMessage(e, 'Please try again.'));
    } finally {
      setToDelete(null);
    }
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: insets.top + 12, paddingBottom: 12 }}>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="chevron-back" size={18} color="#163B73" />
        </Pressable>
        <Text style={{ flex: 1, fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>Community Events</Text>
        <Pressable
          onPress={() => router.push('/(military)/events/create' as any)}
          accessibilityLabel="Create event"
          style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, height: 32, borderRadius: 16, backgroundColor: '#163B73' }}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" />
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontFamily: 'Inter_600SemiBold' }}>Create</Text>
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row', marginHorizontal: 20, marginBottom: 12, padding: 4, borderRadius: 12, backgroundColor: 'rgba(22, 59, 115, 0.07)' }}>
        {(['upcoming', 'mine'] as const).map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 9, backgroundColor: tab === t ? '#FFFFFF' : 'transparent' }}
          >
            <Text style={{ fontSize: 13, fontFamily: 'Inter_600SemiBold', color: tab === t ? '#163B73' : '#62748E' }}>
              {t === 'upcoming' ? 'Upcoming' : 'My events'}
            </Text>
          </Pressable>
        ))}
      </View>

      {tab === 'mine' ? (
        mine.isLoading ? (
          <ActivityIndicator style={{ marginTop: 48 }} color="#163B73" />
        ) : (
          <FlatList
            data={mine.data ?? []}
            keyExtractor={(e) => e.id}
            refreshControl={refreshControl}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 32, flexGrow: 1 }}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <MyEventRow
                event={item}
                onOpen={() => router.push(`/(military)/events/${item.id}` as any)}
                onEdit={() => router.push({ pathname: '/(military)/events/create', params: { id: item.id } } as any)}
                onDelete={() => setToDelete(item)}
              />
            )}
            ListEmptyComponent={
              <View style={{ alignItems: 'center', marginTop: 64, gap: 10 }}>
                <Ionicons name={mine.isError ? 'cloud-offline-outline' : 'calendar-outline'} size={36} color="#90A1B9" />
                <Text style={{ color: '#90A1B9', textAlign: 'center' }}>
                  {mine.isError ? 'Could not load your events' : "You haven't created any events yet"}
                </Text>
              </View>
            }
          />
        )
      ) : null}

      <ConfirmModal
        visible={!!toDelete}
        title="Delete this event?"
        message="This cannot be undone."
        confirmLabel="Delete"
        icon="trash-outline"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => !deleting && setToDelete(null)}
      />

      {tab === 'upcoming' && destination.city ? (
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

      {tab === 'mine' ? null : loading ? (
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
