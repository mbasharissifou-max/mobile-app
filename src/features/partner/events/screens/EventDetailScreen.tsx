import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AttendeeRow from '../components/AttendeeRow';
import StatusBadge from '../components/StatusBadge';
import {
  useDeletePartnerEventMutation,
  useGetPartnerEventQuery,
  usePublishPartnerEventMutation,
  useUnpublishPartnerEventMutation,
} from '../services/partnerEventsApi';
import { mapEvent } from '../hooks/eventMappers';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useToast } from '@/shared/hooks/useToast';
import { extractErrorMessage } from '@/shared/utils/apiError';
type IconName = keyof typeof Ionicons.glyphMap;

// ─────────────────────────────────────────────
// Info card (Date / Time / Location)
// Figma: padding 12, gap 10, radius 16, glass bg + navy shadow
// ─────────────────────────────────────────────
function InfoCard({
  icon, label, value, style, valueStyle,
}: {
  icon: IconName;
  label: string;
  value: string;
  style?: object;
  valueStyle?: object;
}) {
  return (
    <View style={[styles.infoCard, style]}>
      <View style={styles.infoIconCircle}>
        <Ionicons name={icon} size={15} color="#163B73" />
      </View>
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={[styles.infoValue, valueStyle]}>{value}</Text>
      </View>
    </View>
  );
}

export default function EventDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const toast = useToast();
  const {
    data: eventData,
    refetch,
    isLoading,
    isError,
  } = useGetPartnerEventQuery(String(id ?? ''), { skip: !id });
  const { refreshControl } = usePullToRefresh(refetch);
  const event = eventData ? mapEvent(eventData) : undefined;
  const [publishEvent] = usePublishPartnerEventMutation();
  const [unpublishEvent] = useUnpublishPartnerEventMutation();
  const [deleteEvent] = useDeletePartnerEventMutation();
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const status = event?.status ?? 'Published';

  const togglePublish = async () => {
    if (!event || busy) return;
    const publishing = status !== 'Published';
    setBusy(true);
    try {
      if (publishing) await publishEvent(event.id).unwrap();
      else await unpublishEvent(event.id).unwrap();
      toast.success(
        publishing ? 'Event published' : 'Event unpublished',
        publishing ? 'It is now visible to the community.' : 'It is hidden again and saved as a draft.',
      );
    } catch (e) {
      toast.error(
        publishing ? 'Could not publish' : 'Could not unpublish',
        extractErrorMessage(e, 'Please try again.'),
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!event || busy) return;
    setBusy(true);
    try {
      await deleteEvent(event.id).unwrap();
      setConfirmDelete(false);
      toast.success('Event deleted', 'It has been removed for good.');
      router.back();
    } catch (e) {
      setConfirmDelete(false);
      toast.error('Could not delete event', extractErrorMessage(e, 'Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  if (!event) {
    return (
      <View style={[styles.root, styles.notFoundWrap]}>
        <LinearGradient colors={['#FAFBFC', '#EEF5FC']} style={StyleSheet.absoluteFill} />
        {isLoading ? (
          <ActivityIndicator color="#163B73" />
        ) : (
          <>
            <Text style={styles.notFoundText}>
              {isError ? "Couldn't load this event." : 'Event not found.'}
            </Text>
            <View style={styles.notFoundActions}>
              {isError ? (
                <Pressable style={styles.notFoundBtn} onPress={() => void refetch()}>
                  <Text style={styles.notFoundBtnText}>Try again</Text>
                </Pressable>
              ) : null}
              <Pressable style={styles.notFoundBtn} onPress={() => router.back()}>
                <Text style={styles.notFoundBtnText}>Go back</Text>
              </Pressable>
            </View>
          </>
        )}
      </View>
    );
  }

  const stats = [
    { value: event.registeredCount, label: 'Registered', color: '#163B73' },
    { value: event.confirmedCount, label: 'Confirmed', color: '#00A63E' },
    { value: event.pendingCount, label: 'Pending', color: '#FE9A00' },
  ];

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* ── Header: 57px + Edit pill ── */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={8}
              style={styles.backBtn}
              onPress={() => router.back()}
            >
              <Ionicons name="chevron-back" size={18} color="#163B73" />
            </Pressable>
            <Text style={styles.headerTitle}>Event Details</Text>
          </View>

          {/* Edit pill: padding 6 12, gap 4, radius 20, gradient */}
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.editPill}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit event"
              style={styles.editPillPress}
             onPress={() =>
  router.push({
    pathname: '/(partner)/events/create' as any,
    params: { id: event.id },
  })
}
            >
              <Ionicons name="create-outline" size={13} color="#FFFFFF" />
              <Text style={styles.editPillText}>Edit</Text>
            </Pressable>
          </LinearGradient>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero: 345 x 180, radius 16, overlay gradient + title/badge ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.hero}>
            {event.coverUrl ? (
              <Image source={{ uri: event.coverUrl }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            ) : event.image ? (
              <Image source={event.image} style={StyleSheet.absoluteFill} resizeMode="cover" />
            ) : null}
            {/* Figma: linear-gradient(0deg, rgba(22,59,115,0.75) 0%, transparent 55%) */}
            <LinearGradient
              colors={['rgba(22, 59, 115, 0.75)', 'rgba(22, 59, 115, 0)']}
              locations={[0, 0.55]}
              start={{ x: 0.5, y: 1 }}
              end={{ x: 0.5, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitle}>{event.title}</Text>
              <View style={styles.heroBadgeMargin}>
                <StatusBadge label={status} />
              </View>
            </View>
          </View>
        </View>

        {/* ── Date / Time / Location cards ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.infoRow}>
            <InfoCard icon="calendar-outline" label="Date" value={event.date} style={styles.infoHalf} />
            <InfoCard
              icon="time-outline"
              label="Time"
              value={event.time}
              style={styles.infoHalf}
              valueStyle={styles.infoValueTime}
            />
          </View>
          <InfoCard
            icon="location-outline"
            label="Location"
            value={event.location || 'Location not set'}
            style={styles.infoLocation}
            valueStyle={styles.infoValueLocation}
          />
        </View>

        {event.maxParticipants ? (
          <View style={styles.sectionMargin}>
            <InfoCard
              icon="people-outline"
              label="Capacity"
              value={`${event.confirmedCount} of ${event.maxParticipants} spots confirmed`}
              style={styles.infoLocation}
              valueStyle={styles.infoValueLocation}
            />
          </View>
        ) : null}

        {event.description ? (
          <View style={styles.sectionMargin}>
            <Text style={styles.attendeesLabel}>ABOUT</Text>
            <View style={styles.aboutCard}>
              <Text style={styles.aboutText}>{event.description}</Text>
            </View>
          </View>
        ) : null}

        {/* ── Stats card: 345 x 82 with dividers ── */}
        <View style={styles.sectionMargin}>
          <View style={styles.statsCard}>
            {stats.map((stat, index) => (
              <React.Fragment key={stat.label}>
                {index > 0 ? <View style={styles.statDivider} /> : null}
                <View style={styles.statCol}>
                  <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* ── Attendees ── */}
        <View style={styles.sectionMargin}>
          <Text style={styles.attendeesLabel}>ATTENDEES</Text>
          <View style={styles.attendeesCard}>
            {event.attendees.length === 0 ? (
              <Text style={styles.noAttendees}>
                {status === 'Published'
                  ? 'No one has registered yet.'
                  : 'Publish this event to start taking registrations.'}
              </Text>
            ) : (
              event.attendees.map((attendee, index) => (
                <AttendeeRow
                  key={attendee.id}
                  attendee={attendee}
                  isLast={index === event.attendees.length - 1}
                />
              ))
            )}
          </View>
        </View>

        {/* ── Action buttons ── */}
        <View style={styles.sectionMargin}>
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryBtn}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={status === 'Published' ? 'Unpublish event' : 'Publish event'}
              style={styles.primaryBtnPress}
              disabled={busy}
              onPress={() => void togglePublish()}
            >
              {busy ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.primaryBtnText}>
                  {status === 'Published' ? 'Unpublish' : 'Publish'}
                </Text>
              )}
            </Pressable>
          </LinearGradient>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Delete event"
            style={styles.deleteBtn}
            disabled={busy}
            onPress={() => setConfirmDelete(true)}
          >
            <Text style={styles.deleteBtnText}>Delete Event</Text>
          </Pressable>
        </View>
      </ScrollView>

      <ConfirmModal
        visible={confirmDelete}
        title="Delete this event?"
        message={`"${event.title}" and its registrations will be removed permanently.`}
        confirmLabel={busy ? 'Deleting…' : 'Delete'}
        icon="trash"
        variant="danger"
        onConfirm={() => {
          void handleDelete();
        }}
        onCancel={() => {
          if (!busy) setConfirmDelete(false);
        }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FAFBFC' },
  scroll: { flex: 1 },

  notFoundWrap: { alignItems: 'center', justifyContent: 'center' },
  notFoundText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: '#90A1B9' },
  notFoundActions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  notFoundBtn: {
    paddingHorizontal: 18,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundBtnText: { fontFamily: 'Inter_700Bold', fontSize: 12, color: '#163B73' },
  aboutCard: {
    marginTop: 8,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  aboutText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
    color: '#45556C',
  },
  noAttendees: {
    padding: 16,
    textAlign: 'center',
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#90A1B9',
  },

  // ── Header ──
  header: {

  },
  headerRow: {
    height: 57,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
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
  headerTitle: {
    marginLeft: 12,
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
  },
  editPill: { borderRadius: 20 },
  editPillPress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  editPillText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#FFFFFF',
  },

  // Every Figma section: padding 16px 20px 0px
  sectionMargin: { marginTop: 16, paddingHorizontal: 20 },

  // ── Hero: 345 x 180, radius 16, fallback #E2E8F0 ──
  hero: {
    height: 180,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  heroOverlay: { position: 'absolute', left: 16, right: 16, bottom: 16 },
  // Figma: Inter 900, 16px / 20px, #FFFFFF
  heroTitle: {
    fontFamily: 'Inter_900Black',
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  heroBadgeMargin: { marginTop: 4 },

  // ── Info cards ──
  infoRow: { flexDirection: 'row', gap: 8 },
  infoHalf: { flex: 1, height: 68.5 },
  infoLocation: { marginTop: 8, height: 59 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  infoIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
  },
  infoValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    color: '#1D293D',
  },
  infoValueTime: { lineHeight: 14 },
  infoValueLocation: { fontSize: 12, lineHeight: 18 },

  // ── Stats: 345 x 82, dividers 1 x 40 #F1F5F9 ──
  statsCard: {
    height: 82,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  statCol: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // Figma: Inter 900, 22px / 33px
  statValue: {
    fontFamily: 'Inter_900Black',
    fontSize: 22,
    lineHeight: 33,
    textAlign: 'center',
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
    textAlign: 'center',
  },
  statDivider: { width: 1, height: 40, backgroundColor: '#F1F5F9' },

  // ── Attendees ──
  attendeesLabel: {
    paddingHorizontal: 4,
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
  },
  attendeesCard: {
        marginTop: 8,
        backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },

  // ── Buttons: 345 x 47.5, radius 16 ──
  primaryBtn: { borderRadius: 16 },
  primaryBtnPress: {
    height: 47.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  deleteBtn: {
    marginTop: 8,
    height: 47.5,
    borderRadius: 16,
    backgroundColor: 'rgba(254, 242, 242, 0.8)',
    borderWidth: 2,
    borderColor: '#FFE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    color: '#FB2C36',
  },
});
