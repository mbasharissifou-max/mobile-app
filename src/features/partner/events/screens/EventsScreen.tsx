import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EventCard from '../components/EventCard';
import { useEvents } from '../hooks/useEvents';
import { EVENT_CATEGORIES } from '../constants/eventsData';
// ─────────────────────────────────────────────
// Filter chip (matches Figma chips: 8px 16px padding, radius 20)
// ─────────────────────────────────────────────
interface ChipProps {
  label: string;
  active: boolean;
  variant?: 'gradient' | 'yellow';
  onPress: () => void;
}

function FilterChip({ label, active, variant = 'gradient', onPress }: ChipProps) {
  if (active && variant === 'gradient') {
    return (
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.chipGradient}
      >
        <Pressable onPress={onPress} style={styles.chipPress}>
          <Text style={styles.chipTextActive}>{label}</Text>
        </Pressable>
      </LinearGradient>
    );
  }

  if (active && variant === 'yellow') {
    return (
      <Pressable onPress={onPress} style={[styles.chipBase, styles.chipYellow]}>
        <Text style={styles.chipTextYellow}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={styles.chipBase}>
      <Text style={styles.chipTextInactive}>{label}</Text>
    </Pressable>
  );
}

export default function EventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const {
    events,
    search,
    setSearch,
    type,
    setType,
    timeframe,
    setTimeframe,
    deleteEvent,
    duplicateEvent,
  } = useEvents();

  return (
    <View style={styles.root}>
      {/* Figma: background linear-gradient(180deg, #FAFBFC 0%, #EEF5FC 100%) */}
      <LinearGradient colors={['#FAFBFC', '#EEF5FC']} style={StyleSheet.absoluteFill} />

      {/* ── Header: 57px, white 0.9 bg ── */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={8}
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Events &amp; Announcements</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Search bar (section: 16px 20px 0) ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={14} color="#90A1B9" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search events & announcements…"
              placeholderTextColor="#90A1B9"
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* ── Filter chips ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.chipRow}>
            <FilterChip label="Events" active={type === 'Events'} onPress={() => setType('Events')} />
            <FilterChip
              label="Announcements"
              active={type === 'Announcements'}
              onPress={() => setType('Announcements')}
            />
          </View>
          <View style={[styles.chipRow, styles.chipRowMargin]}>
            <FilterChip
              label="Upcoming"
              variant="yellow"
              active={timeframe === 'Upcoming'}
              onPress={() => setTimeframe('Upcoming')}
            />
            <FilterChip
              label="Past"
              variant="yellow"
              active={timeframe === 'Past'}
              onPress={() => setTimeframe('Past')}
            />
          </View>
        </View>

        {/* ── Create Event button ── */}
        <View style={styles.sectionMargin}>
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.createBtn}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Create event"
              style={styles.createBtnPress}
              onPress={() => router.push('/(partner)/create-event' as any)}
            >
              <Ionicons name="add" size={16} color="#FFFFFF" />
              <Text style={styles.createBtnText}>Create Event</Text>
            </Pressable>
          </LinearGradient>
        </View>

        {/* ── Event cards (gap 12) ── */}
        <View style={styles.cardsSection}>
          {events.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={28} color="#90A1B9" />
              <Text style={styles.emptyTitle}>No events found</Text>
              <Text style={styles.emptySubtitle}>Try adjusting your search or filters.</Text>
            </View>
          ) : (
            events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onView={() => router.push(`/(partner)/events/${event.id}` as any)}
                onEdit={() =>
                  router.push({
                    pathname: '/(partner)/create-event' as any,
                    params: { id: event.id },
                  })
                }
                onDuplicate={() => duplicateEvent(event.id)}
                onDelete={() => deleteEvent(event.id)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },

  // ── Header: 57px, padding 12 20, bg rgba(255,255,255,0.9) ──
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.5)',
  },
  headerRow: {
    height: 57,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  // Figma Button: 32x32, white, border #F1F5F9, full radius, small shadow
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  // Figma: Inter 700, 16px / 24px, #163B73, gap 12 from back button
  headerTitle: {
    marginLeft: 12,
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
  },

  // Every Figma section: padding 16px 20px 0px
  sectionMargin: { marginTop: 16, paddingHorizontal: 20 },

  // ── Search: padding 10 12, gap 8, radius 20, glass bg ──
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 16,
    color: '#1D293D',
    padding: 0,
  },

  // ── Chips: padding 8 16, radius 20 ──
  chipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  chipRowMargin: { marginTop: 8 },
  chipGradient: { borderRadius: 20 },
  chipPress: { paddingHorizontal: 16, paddingVertical: 8 },
  chipTextActive: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  chipBase: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    borderRadius: 20,
  },
  chipTextInactive: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#62748E',
    textAlign: 'center',
  },
  // Figma "Upcoming": background #F4C542, text #163B73
  chipYellow: { backgroundColor: '#F4C542', borderWidth: 0 },
  chipTextYellow: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#163B73',
    textAlign: 'center',
  },

  // ── Create Event: 345 x 43.5, radius 16, gradient 135deg ──
  createBtn: { borderRadius: 16 },
  createBtnPress: {
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  createBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    color: '#FFFFFF',
  },

  // ── Cards: section 16 20 0, cards separated by 12 ──
  cardsSection: {
    marginTop: 16,
    paddingHorizontal: 20,
    gap: 12,
  },

  emptyState: { alignItems: 'center', paddingVertical: 40, gap: 6 },
  emptyTitle: { fontFamily: 'Inter_700Bold', fontSize: 14, lineHeight: 20, color: '#314158' },
  emptySubtitle: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 16, color: '#90A1B9' },
});