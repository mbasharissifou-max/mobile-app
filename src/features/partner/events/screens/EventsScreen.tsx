import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';

import EventCard from '../components/EventCard';
import EventCardSkeleton from '../components/EventCard.skeleton';
import { useEvents } from '../hooks/useEvents';

// ─────────────────────────────────────────────
// Filter chip
// ─────────────────────────────────────────────

interface ChipProps {
  label: string;
  active: boolean;
  variant?: 'gradient' | 'yellow';
  onPress: () => void;
}

function FilterChip({
  label,
  active,
  variant = 'gradient',
  onPress,
}: ChipProps) {
  if (active && variant === 'gradient') {
    return (
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.chipGradient}
      >
        <Pressable
          onPress={onPress}
          style={styles.chipPress}
        >
          <Text style={styles.chipTextActive}>
            {label}
          </Text>
        </Pressable>
      </LinearGradient>
    );
  }

  if (active && variant === 'yellow') {
    return (
      <Pressable
        onPress={onPress}
        style={[
          styles.chipBase,
          styles.chipYellow,
        ]}
      >
        <Text style={styles.chipTextYellow}>
          {label}
        </Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={styles.chipBase}
    >
      <Text style={styles.chipTextInactive}>
        {label}
      </Text>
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
    isLoading,
    isError,
    totalCount,
    refetch,
  } = useEvents();
  const { refreshControl } = usePullToRefresh(refetch);
  const [pendingDelete, setPendingDelete] = useState<{ id: string; title: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!pendingDelete || deleting) return;
    setDeleting(true);
    await deleteEvent(pendingDelete.id);
    setDeleting(false);
    setPendingDelete(null);
  };

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <View style={styles.root}>
        <ScrollView
          style={styles.scroll}
          refreshControl={refreshControl}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 32,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.header,
              {
                paddingTop: insets.top,
              },
            ]}
          >
            <View style={styles.headerRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                hitSlop={8}
                style={styles.backBtn}
                onPress={() => router.back()}
              >
                <Ionicons
                  name="chevron-back"
                  size={18}
                  color="#163B73"
                />
              </Pressable>

              <Text style={styles.headerTitle}>
                Events &amp; Announcements
              </Text>
            </View>
          </View>

          {/* Search bar */}
          <View style={styles.sectionMargin}>
            <View style={styles.searchBar}>
              <Ionicons
                name="search-outline"
                size={14}
                color="#90A1B9"
              />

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

          {/* Filter chips */}
          <View style={styles.sectionMargin}>
            <View style={styles.chipRow}>
              <FilterChip
                label="Events"
                active={type === 'Events'}
                onPress={() => setType('Events')}
              />

              <FilterChip
                label="Announcements"
                active={type === 'Announcements'}
                onPress={() =>
                  setType('Announcements')
                }
              />
            </View>

            <View
              style={[
                styles.chipRow,
                styles.chipRowMargin,
              ]}
            >
              <FilterChip
                label="Upcoming"
                variant="yellow"
                active={timeframe === 'Upcoming'}
                onPress={() =>
                  setTimeframe('Upcoming')
                }
              />

              <FilterChip
                label="Past"
                variant="yellow"
                active={timeframe === 'Past'}
                onPress={() =>
                  setTimeframe('Past')
                }
              />
            </View>
          </View>

          {/* Create Event button */}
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
                onPress={() => router.push('/(partner)/events/create' as any)}
              >
                <Ionicons
                  name="add"
                  size={16}
                  color="#FFFFFF"
                />

                <Text style={styles.createBtnText}>
                  Create Event
                </Text>
              </Pressable>
            </LinearGradient>
          </View>

          {/* Event cards */}
          <View style={styles.cardsSection}>
            {isLoading ? (
              <>
                <EventCardSkeleton />
                <EventCardSkeleton />
                <EventCardSkeleton />
              </>
            ) : isError && totalCount === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="cloud-offline-outline" size={28} color="#90A1B9" />
                <Text style={styles.emptyTitle}>Couldn't load your events</Text>
                <Text style={styles.emptySubtitle}>Check your connection and pull down to retry.</Text>
              </View>
            ) : events.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons
                  name="calendar-outline"
                  size={28}
                  color="#90A1B9"
                />

                <Text style={styles.emptyTitle}>
                  {totalCount === 0 ? 'No events yet' : 'No events found'}
                </Text>

                <Text style={styles.emptySubtitle}>
                  {totalCount === 0
                    ? 'Create your first event or announcement for the community.'
                    : 'Try adjusting your search or filters.'}
                </Text>
              </View>
            ) : (
              events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onView={() =>
                    router.push(
                      `/(partner)/events/${event.id}` as any,
                    )
                  }
                 onEdit={() =>
  router.push({
    pathname: '/(partner)/events/create' as any,
    params: { id: event.id },
  })
}
                  onDuplicate={() => {
                    void duplicateEvent(event.id);
                  }}
                  onDelete={() => setPendingDelete({ id: event.id, title: event.title })}
                />
              ))
            )}
          </View>
        </ScrollView>
      </View>

      <ConfirmModal
        visible={pendingDelete !== null}
        title="Delete this event?"
        message={`"${pendingDelete?.title ?? ''}" and its registrations will be removed permanently.`}
        confirmLabel={deleting ? 'Deleting…' : 'Delete'}
        icon="trash"
        variant="danger"
        onConfirm={() => {
          void confirmDelete();
        }}
        onCancel={() => {
          if (!deleting) setPendingDelete(null);
        }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  header: {},

  headerRow: {
    height: 57,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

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
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  headerTitle: {
    marginLeft: 12,
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
  },

  sectionMargin: {
    marginTop: 16,
    paddingHorizontal: 20,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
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

  chipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },

  chipRowMargin: {
    marginTop: 8,
  },

  chipGradient: {
    borderRadius: 20,
  },

  chipPress: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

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

  chipYellow: {
    backgroundColor: '#F4C542',
    borderWidth: 0,
  },

  chipTextYellow: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#163B73',
    textAlign: 'center',
  },

  createBtn: {
    borderRadius: 16,
  },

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

  cardsSection: {
    marginTop: 16,
    paddingHorizontal: 20,
    gap: 12,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 6,
  },

  emptyTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#314158',
  },

  emptySubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#90A1B9',
  },
});
