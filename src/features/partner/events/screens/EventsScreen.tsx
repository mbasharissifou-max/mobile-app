import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { EVENT_CATEGORIES } from '../constants/eventsData';
import { useEvents } from '../hooks/useEvents';
import EventCard from '../components/EventCard';
import EventCardSkeleton from '../components/EventCard.skeleton';

export default function EventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { events, activeCategory, setActiveCategory, loading } = useEvents();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Events</Text>
            <Pressable onPress={() => router.push('/(partner)/create-event' as any)} style={{ backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Create</Text>
            </Pressable>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {EVENT_CATEGORIES.map((cat) => (
              <Pressable key={cat} onPress={() => setActiveCategory(cat)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 12, backgroundColor: activeCategory === cat ? colors.primary : colors.surfaceAlt }}>
                <Text style={{ color: activeCategory === cat ? '#FFFFFF' : colors.textSecondary, fontWeight: '600', fontSize: 13 }}>{cat}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {loading ? <>{[0, 1].map((i) => <EventCardSkeleton key={i} />)}</> : events.length === 0 ? <View style={{ alignItems: 'center', paddingVertical: 40 }}><Text style={{ color: colors.textSecondary }}>No events</Text></View> : events.map((ev) => <EventCard key={ev.id} event={ev} onPress={() => router.push(`/(partner)/events/${ev.id}` as any)} />)}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}