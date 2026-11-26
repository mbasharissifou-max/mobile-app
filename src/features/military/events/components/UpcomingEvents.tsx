import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useUpcomingEvents } from '../hooks/useEvents';
import { useDestination } from '../../destination/useDestination';

/** Home section: the next few community events. Renders nothing when there are none. */
export function UpcomingEvents() {
  const router = useRouter();
  // Events near the family's destination (all events when none is set).
  const destination = useDestination();
  const { events, loading } = useUpcomingEvents(destination.city || undefined);
  if (loading || events.length === 0) return null;
  const shown = events.slice(0, 3);

  return (
    <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>Upcoming Events</Text>
        <Pressable onPress={() => router.push('/(military)/events' as any)} hitSlop={8}>
          <Text style={{ fontSize: 13, fontFamily: 'Inter_500Medium', color: '#275DAD' }}>See All</Text>
        </Pressable>
      </View>
      <View
        style={{
          marginTop: 12,
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: '#F1F5F9',
        }}
      >
        {shown.map((e, i) => (
          <Pressable
            key={e.id}
            onPress={() => router.push(`/(military)/events/${e.id}` as any)}
            style={{ padding: 14, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: '#F1F5F9' }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#1D293D' }}>
                  {e.title}
                </Text>
                <Text numberOfLines={1} style={{ fontSize: 11, fontFamily: 'Inter_400Regular', color: '#62748E', marginTop: 2 }}>
                  {e.dateLabel} · {e.timeLabel}
                </Text>
              </View>
              {e.going ? <Ionicons name="checkmark-circle" size={16} color="#16A34A" /> : null}
              <Ionicons name="chevron-forward" size={14} color="#CBD5E1" />
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
