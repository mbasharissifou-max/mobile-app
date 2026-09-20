// src/features/partner/jobs/screens/JobApplicationsScreen.tsx
//
// Partner sees everyone who applied to ONE of their jobs and moves each
// application through: Applied -> Reviewed -> Shortlisted / Rejected.
// The applicant gets a notification on every change (done by the backend).

import React, { useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useToast } from '@/shared/hooks/useToast';
import {
  useGetJobApplicationsQuery,
  useGetMyJobQuery,
  useUpdateApplicationStatusMutation,
} from '../../../jobs/services/jobsApi';
import type {
  ApiApplicationStatus,
  ApiJobApplicationRow,
} from '../../../jobs/services/jobsApi';
import { timeAgo } from '../../../jobs/utils/jobMappers';

const STATUS_STYLES: Record<
  ApiApplicationStatus,
  { bg: string; color: string; label: string }
> = {
  applied: { bg: '#EFF6FF', color: '#155DFC', label: 'Applied' },
  reviewed: { bg: '#FEF3C7', color: '#B45309', label: 'Reviewed' },
  shortlisted: { bg: '#DCFCE7', color: '#008236', label: 'Shortlisted' },
  rejected: { bg: '#FFE2E2', color: '#E7000B', label: 'Rejected' },
};

const STATUS_ACTIONS: { status: ApiApplicationStatus; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { status: 'reviewed', label: 'Reviewed', icon: 'eye-outline' },
  { status: 'shortlisted', label: 'Shortlist', icon: 'star-outline' },
  { status: 'rejected', label: 'Reject', icon: 'close-circle-outline' },
];

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function ApplicantCard({
  row,
  busy,
  onChangeStatus,
}: {
  row: ApiJobApplicationRow;
  busy: boolean;
  onChangeStatus: (row: ApiJobApplicationRow, status: ApiApplicationStatus) => void;
}) {
  const st = STATUS_STYLES[row.status];
  return (
    <View style={[styles.card, busy && styles.cardBusy]}>
      <View style={styles.cardTop}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(row.applicant.name)}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.name} numberOfLines={1}>{row.applicant.name}</Text>
          <Text style={styles.applied}>Applied {timeAgo(row.appliedAt)}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: st.bg }]}>
          <Text style={[styles.badgeText, { color: st.color }]}>{st.label}</Text>
        </View>
      </View>

      {/* Contact */}
      <Pressable
        style={styles.contactRow}
        onPress={() => Linking.openURL(`mailto:${row.applicant.email}`).catch(() => {})}
      >
        <Ionicons name="mail-outline" size={12} color="#163B73" />
        <Text style={styles.contactText} numberOfLines={1}>{row.applicant.email}</Text>
      </Pressable>
      {row.applicant.phone ? (
        <Pressable
          style={styles.contactRow}
          onPress={() => Linking.openURL(`tel:${row.applicant.phone}`).catch(() => {})}
        >
          <Ionicons name="call-outline" size={12} color="#163B73" />
          <Text style={styles.contactText}>{row.applicant.phone}</Text>
        </Pressable>
      ) : null}

      {row.note ? (
        <View style={styles.noteBox}>
          <Text style={styles.noteLabel}>NOTE FROM APPLICANT</Text>
          <Text style={styles.noteText}>{row.note}</Text>
        </View>
      ) : null}

      {/* Status actions: the current status is hidden so every tap changes something. */}
      <View style={styles.actions}>
        {STATUS_ACTIONS.filter((a) => a.status !== row.status).map((a) => (
          <Pressable
            key={a.status}
            style={styles.actionBtn}
            disabled={busy}
            onPress={() => onChangeStatus(row, a.status)}
            accessibilityRole="button"
            accessibilityLabel={`Mark ${row.applicant.name} as ${a.label}`}
          >
            <Ionicons
              name={a.icon}
              size={12}
              color={a.status === 'rejected' ? '#EF4444' : '#64748B'}
            />
            <Text
              style={[
                styles.actionText,
                a.status === 'rejected' && styles.actionTextDanger,
              ]}
            >
              {a.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function JobApplicationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const jobId = String(id ?? '');

  const { data: job } = useGetMyJobQuery(jobId, { skip: !jobId });
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetJobApplicationsQuery(jobId, { skip: !jobId });
  const [updateStatus] = useUpdateApplicationStatusMutation();
  const [busyId, setBusyId] = useState<string | null>(null);

  const rows = data?.items ?? [];

  const handleChangeStatus = async (
    row: ApiJobApplicationRow,
    status: ApiApplicationStatus,
  ) => {
    try {
      setBusyId(row.id);
      await updateStatus({ applicationId: row.id, jobId, status }).unwrap();
      toast.success(`Marked as ${STATUS_STYLES[status].label}`);
    } catch (e) {
      toast.error('Could not update', (e as { message?: string })?.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={18} color="#163B73" />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Applications</Text>
          {job ? (
            <Text style={styles.headerSub} numberOfLines={1}>
              {job.position} · {job.company}
            </Text>
          ) : null}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            tintColor="#163B73"
          />
        }
      >
        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator color="#163B73" />
          </View>
        ) : error && rows.length === 0 ? (
          <View style={styles.center}>
            <Text style={styles.muted}>
              {(error as { message?: string }).message ?? 'Could not load applications.'}
            </Text>
            <Pressable onPress={refetch}>
              <Text style={styles.link}>Try again</Text>
            </Pressable>
          </View>
        ) : rows.length === 0 ? (
          <View style={styles.center}>
            <Ionicons name="people-outline" size={32} color="#90A1B9" />
            <Text style={styles.muted}>No applications yet</Text>
            <Text style={styles.mutedSmall}>
              When someone applies to this job, they will show up here.
            </Text>
          </View>
        ) : (
          rows.map((row) => (
            <ApplicantCard
              key={row.id}
              row={row}
              busy={busyId === row.id}
              onChangeStatus={handleChangeStatus}
            />
          ))
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    borderRadius: 9999,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 16, lineHeight: 24, fontFamily: 'Inter_700Bold', color: '#163B73' },
  headerSub: { fontSize: 11, lineHeight: 16, fontFamily: 'Inter_400Regular', color: '#62748E' },

  content: { paddingHorizontal: 20, paddingTop: 4, gap: 12 },

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  cardBusy: { opacity: 0.5 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#163B73',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 13, fontFamily: 'Inter_700Bold', color: '#FFFFFF' },
  cardInfo: { flex: 1 },
  name: { fontSize: 14, lineHeight: 21, fontFamily: 'Inter_700Bold', color: '#1D293D' },
  applied: { fontSize: 11, lineHeight: 16, fontFamily: 'Inter_400Regular', color: '#90A1B9' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999 },
  badgeText: { fontSize: 10, lineHeight: 15, fontFamily: 'Inter_700Bold' },

  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  contactText: { flex: 1, fontSize: 12, lineHeight: 16, fontFamily: 'Inter_500Medium', color: '#163B73' },

  noteBox: { marginTop: 12, padding: 10, borderRadius: 12, backgroundColor: '#F8FAFC' },
  noteLabel: {
    fontSize: 9,
    lineHeight: 14,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.25,
    color: '#90A1B9',
    marginBottom: 2,
  },
  noteText: { fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular', color: '#1D293D' },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionText: { fontSize: 11, lineHeight: 16, fontFamily: 'Inter_600SemiBold', color: '#64748B' },
  actionTextDanger: { color: '#EF4444' },

  center: { alignItems: 'center', paddingVertical: 48, gap: 8 },
  muted: { fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#62748E', textAlign: 'center' },
  mutedSmall: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#90A1B9', textAlign: 'center' },
  link: { fontSize: 13, fontFamily: 'Inter_700Bold', color: '#163B73' },
});
