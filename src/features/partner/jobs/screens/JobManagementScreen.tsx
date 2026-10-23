// src/features/partner/jobs/screens/JobManagementScreen.tsx
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { JOB_FILTERS } from '../constants/jobsData';
import type { JobStatus } from '../types/job.types';
import {
  useCreateJobMutation,
  useDeleteJobMutation,
  useGetMyJobStatsQuery,
  useGetMyJobsQuery,
} from '../../../jobs/services/jobsApi';
import type { ApiJobListing } from '../../../jobs/services/jobsApi';
import {
  toPartnerJob,
  type PartnerJobView,
} from '../../../jobs/utils/jobMappers';
import { useToast } from '@/shared/hooks/useToast';

// ─────────────────────────────────────────────────────────────
// STATUS BADGE COLORS (Figma)
// Active:  bg #DCFCE7 / text #008236
// Expired: bg #FFE2E2 / text #E7000B
// Draft:   neutral gray (not shown in Figma)
// ─────────────────────────────────────────────────────────────
const STATUS_STYLES: Record<JobStatus, { bg: string; color: string; label: string }> = {
  active: { bg: '#DCFCE7', color: '#008236', label: 'Active' },
  expired: { bg: '#FFE2E2', color: '#E7000B', label: 'Expired' },
  draft: { bg: '#F1F5F9', color: '#62748E', label: 'Draft' },
  pending: { bg: '#FEF3C7', color: '#B45309', label: 'Pending Approval' },
};

// ─────────────────────────────────────────────────────────────
// STAT CARD
// Figma: 109.66 x 71.5 | padding: 12px | radius: 16px
// bg: rgba(255,255,255,0.8) | shadow: 0 4 24 rgba(22,59,115,0.09)
// ─────────────────────────────────────────────────────────────
function StatCard({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <View style={styles.statLabelMargin}>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// FILTER CHIP
// Active: gradient pill | Inactive: white 70% + border
// ─────────────────────────────────────────────────────────────
function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  if (active) {
    return (
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.chipActive}
      >
        <Pressable onPress={onPress} style={styles.chipPressable}>
          <Text style={styles.chipTextActive}>{label}</Text>
        </Pressable>
      </LinearGradient>
    );
  }
  return (
    <Pressable onPress={onPress} style={styles.chipInactive}>
      <Text style={styles.chipTextInactive}>{label}</Text>
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────────
// JOB CARD
// Figma: 345 x 185 | padding: 16px | radius: 16px
// bg: rgba(255,255,255,0.8) | shadow: 0 4 24 rgba(22,59,115,0.09)
// ─────────────────────────────────────────────────────────────
function JobCard({
  job,
  first,
  onEdit,
  onDuplicate,
  onDelete,
  onViewApplications,
}: {
  job: PartnerJobView;
  first: boolean;
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onViewApplications: (id: string) => void;
}) {
  const status = STATUS_STYLES[job.status];

  return (
    <View style={!first && styles.jobCardGap}>
      <View style={styles.jobCard}>
        {/* ── HEADER ROW ── */}
        <View style={styles.jobHeaderRow}>
          <View>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobCompany}>{job.company}</Text>
          </View>

          <View style={styles.jobBadges}>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.statusBadgeText, { color: status.color }]}>
                {status.label}
              </Text>
            </View>

            {job.isMilitaryFriendly && (
              <View style={styles.milBadge}>
                <Ionicons name="star" size={8} color="#FBBF24" />
                <Text style={styles.milBadgeText}>Mil. Friendly</Text>
              </View>
            )}
          </View>
        </View>

        {/* ── DETAILS ── */}
        <View style={styles.detailsMargin}>
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={10} color="#163B73" />
            <Text style={styles.detailText}>{job.location}</Text>
            <View style={styles.modeChip}>
              <Text style={styles.modeChipText}>{job.workMode}</Text>
            </View>
          </View>

          <View style={[styles.detailRow, styles.detailRowMargin]}>
            <Ionicons name="cash-outline" size={10} color="#163B73" />
            <Text style={styles.detailText}>{job.salary}</Text>
          </View>

          <View style={[styles.detailRow, styles.detailRowMargin]}>
            <Ionicons name="time-outline" size={10} color="#90A1B9" />
            <Text style={styles.detailTextMuted}>Expires {job.expiresAt}</Text>
          </View>
        </View>

        {/* ── ADMIN REJECTION NOTE (only when a listing was sent back) ── */}
        {job.status === 'draft' && job.rejectionReason ? (
          <View style={styles.rejectionBox}>
            <Ionicons name="alert-circle-outline" size={12} color="#B91C1C" />
            <Text style={styles.rejectionText}>
              Needs changes: {job.rejectionReason}
            </Text>
          </View>
        ) : null}

        {/* ── APPLICATIONS ── */}
        <Pressable
          style={styles.applicationsRow}
          onPress={() => onViewApplications(job.id)}
          accessibilityRole="button"
          accessibilityLabel={`View applications for ${job.title}`}
        >
          <Ionicons name="people-outline" size={12} color="#163B73" />
          <Text style={styles.applicationsText}>
            {job.applicationCount}{' '}
            {job.applicationCount === 1 ? 'Application' : 'Applications'}
          </Text>
          <Ionicons name="chevron-forward" size={12} color="#90A1B9" />
        </Pressable>

        {/* ── ACTION ROW ── */}
        <View style={styles.actionsRow}>
          <Pressable style={styles.actionBtn} onPress={() => onEdit(job.id)}>
            <Ionicons name="create-outline" size={11} color="#64748B" />
            <Text style={styles.actionText}>Edit</Text>
          </Pressable>

          <Pressable style={styles.actionBtn} onPress={() => onDuplicate(job.id)}>
            <Ionicons name="copy-outline" size={11} color="#64748B" />
            <Text style={styles.actionText}>Duplicate</Text>
          </Pressable>

          <View style={styles.actionSpacer} />

          <Pressable style={styles.actionBtn} onPress={() => onDelete(job.id)}>
            <Ionicons name="trash-outline" size={11} color="#EF4444" />
            <Text style={styles.actionTextDanger}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────
export default function JobManagementScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const {
    data: jobsPage,
    isLoading,
    isFetching,
    error: loadError,
    refetch,
  } = useGetMyJobsQuery();
  const { data: stats } = useGetMyJobStatsQuery();
  const [createJob] = useCreateJobMutation();
  const [deleteJob] = useDeleteJobMutation();
  const [busyId, setBusyId] = useState<string | null>(null);

  const rawJobs: ApiJobListing[] = jobsPage?.items ?? [];

  const jobs: PartnerJobView[] = useMemo(
    () => rawJobs.map(toPartnerJob),
    [rawJobs],
  );

  const filteredJobs = jobs.filter((job) => {
    switch (activeFilter) {
      case 'Active': return job.status === 'active';
      case 'Draft': return job.status === 'draft';
      case 'Pending': return job.status === 'pending';
      case 'Expired': return job.status === 'expired';
      case 'Remote': return job.workMode === 'Remote';
      case 'Hybrid': return job.workMode === 'Hybrid';
      default: return true;
    }
  });

  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const pendingDeleteJob = jobs.find((j) => j.id === pendingDeleteId);

  const handleDelete = (id: string) => setPendingDeleteId(id);

  const confirmDelete = async () => {
    const id = pendingDeleteId;
    if (!id) return;
    setPendingDeleteId(null);
    try {
      setBusyId(id);
      await deleteJob(id).unwrap();
      toast.success('Job deleted');
    } catch (e) {
      toast.error('Could not delete job', (e as { message?: string })?.message);
    } finally {
      setBusyId(null);
    }
  };

  // Duplicate = create a NEW draft copy from the original's fields.
  // A draft needs no admin approval; the partner reviews it and presses Publish.
  const handleDuplicate = async (id: string) => {
    const src = rawJobs.find((j) => j.id === id);
    if (!src) return;
    try {
      setBusyId(id);
      await createJob({
        position: `${src.position} (Copy)`,
        company: src.company,
        companyWebsite: src.companyWebsite ?? undefined,
        industry: src.industry ?? undefined,
        location: src.location ?? undefined,
        workMode: src.workMode,
        employmentType: src.employmentType,
        salaryMin: src.salaryMin ?? undefined,
        salaryMax: src.salaryMax ?? undefined,
        experience: src.experience ?? undefined,
        qualification: src.qualification ?? undefined,
        about: src.about ?? undefined,
        isMilitaryFriendly: src.isMilitaryFriendly,
        benefits: src.benefits.map((b) => b.benefit),
        applyLink: src.applyLink ?? undefined,
        // Dates are intentionally NOT copied: an old deadline would expire the copy instantly.
        publish: false,
      }).unwrap();
      toast.success('Job duplicated', 'A draft copy was created.');
    } catch (e) {
      toast.error('Could not duplicate job', (e as { message?: string })?.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleEdit = (id: string) =>
    router.push({
      pathname: '/(partner)/jobs/create' as any,
      params: { id },
    });

  const handleViewApplications = (id: string) =>
    router.push({
      pathname: '/(partner)/jobs/applications' as any,
      params: { id },
    });

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>


      {/* ── SCROLLABLE CONTENT ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            tintColor="#163B73"
          />
        }
      >
              {/* ── HEADER ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Job Management</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create job"
         onPress={() => router.push('/(partner)/jobs/create' as any)}
          style={({ pressed }) => [pressed && styles.btnPressed]}
        >
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.createBtn}
          >
            <Ionicons name="add" size={13} color="#FFFFFF" />
            <Text style={styles.createBtnText}>Create</Text>
          </LinearGradient>
        </Pressable>
      </View>
        {/* ── STATS ROW ── */}
        <View style={styles.statsRowMargin}>
          <View style={styles.statsRow}>
            <StatCard value={String(stats?.activeJobs ?? 0)} label="Active Jobs" color="#22C55E" />
            <StatCard value={String(stats?.expiredJobs ?? 0)} label="Expired Jobs" color="#EF4444" />
            <StatCard value={String(stats?.applications ?? 0)} label="Applications" color="#163B73" />
          </View>
        </View>

        {/* ── FILTER CHIPS ── */}
        <View style={styles.chipsMargin}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {JOB_FILTERS.map((filter) => (
              <FilterChip
                key={filter}
                label={filter}
                active={filter === activeFilter}
                onPress={() => setActiveFilter(filter)}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── JOB CARDS ── */}
        <View style={styles.listMargin}>
          {isLoading ? (
            <View style={styles.emptyState}>
              <ActivityIndicator color="#163B73" />
            </View>
          ) : loadError && jobs.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {(loadError as { message?: string }).message ?? 'Could not load your jobs.'}
              </Text>
              <Pressable onPress={refetch} style={styles.retryBtn}>
                <Text style={styles.retryText}>Try again</Text>
              </Pressable>
            </View>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => (
              <View key={job.id} style={busyId === job.id ? styles.busyCard : undefined}>
                <JobCard
                  job={job}
                  first={idx === 0}
                  onEdit={handleEdit}
                  onDuplicate={handleDuplicate}
                  onDelete={handleDelete}
                  onViewApplications={handleViewApplications}
                />
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {jobs.length === 0
                  ? 'You have not posted any jobs yet. Tap Create to add one.'
                  : 'No jobs match this filter'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
      <ConfirmModal
        visible={!!pendingDeleteId}
        title="Delete job?"
        message={`"${pendingDeleteJob?.title ?? 'This job'}" and its applications will be permanently removed.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        icon="trash-outline"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  // ═══════════════════════════════════════════════════════
  // HEADER
  // Figma: height 57 | padding 12px 20px
  // bg rgba(255,255,255,0.9) | border-bottom rgba(255,255,255,0.5)
  // ═══════════════════════════════════════════════════════
header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 20,
  paddingVertical: 12,

},
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  // Figma: 32x32 circle | white | border #F1F5F9 | shadow 0 1 3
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
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
  },
  // Figma: pill | padding 6px 12px | gap 4 | gradient 135deg | radius 20
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
    paddingHorizontal: 12,
    gap: 4,
    borderRadius: 20,
  },
  createBtnText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  btnPressed: { opacity: 0.9 },

  // ═══════════════════════════════════════════════════════
  // STATS ROW
  // Figma: padding 16px 20px 0px | 3 cards | gap 8
  // ═══════════════════════════════════════════════════════
  statsRowMargin: { paddingTop: 16, paddingHorizontal: 20 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: {
    flex: 1,
    height: 71.5,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  statValue: {
    fontSize: 20,
    lineHeight: 30,
    fontFamily: 'Inter_900Black',
    textAlign: 'center',
  },
  statLabelMargin: { paddingTop: 2 },
  statLabel: {
    fontSize: 9,
    lineHeight: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    color: '#62748E',
  },

  // ═══════════════════════════════════════════════════════
  // FILTER CHIPS
  // Figma: margin-top 16 | padding 0 20 | gap 8 | height 30.5
  // ═══════════════════════════════════════════════════════
  chipsMargin: { paddingTop: 16 },
  chipsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 2,
  },
  chipActive: { borderRadius: 9999, overflow: 'hidden', alignSelf: 'flex-start' },
  chipPressable: { paddingHorizontal: 12, paddingVertical: 6 },
  chipTextActive: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  chipInactive: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    borderRadius: 9999,
  },
  chipTextInactive: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#62748E',
    textAlign: 'center',
  },

  // ═══════════════════════════════════════════════════════
  // JOB LIST
  // Figma: padding 16px 20px 0px | gap 12 between cards
  // ═══════════════════════════════════════════════════════
  listMargin: { paddingTop: 16, paddingHorizontal: 20 },
  jobCardGap: { marginTop: 12 },
  jobCard: {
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

  // ── Card header ──
  jobHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  jobTitle: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: 'Inter_700Bold',
    color: '#1D293D',
  },
  jobCompany: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_400Regular',
    color: '#62748E',
  },
  jobBadges: { alignItems: 'flex-end', gap: 4 },
  // Figma: padding 2px 8px | pill
  statusBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 9999 },
  statusBadgeText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_700Bold',
  },
  // Figma: padding 2px 6px | gap 2 | bg #FFFBEB | star #FBBF24
  milBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 2,
    borderRadius: 9999,
    backgroundColor: '#FFFBEB',
  },
  milBadgeText: {
    fontSize: 9,
    lineHeight: 14,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
  },

  // ── Detail rows ──
  detailsMargin: { paddingTop: 8 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detailRowMargin: { marginTop: 4 },
  detailText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#62748E',
  },
  detailTextMuted: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
  },
  // Figma: padding 2px 6px | bg #EFF6FF | text #155DFC
  modeChip: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 9999,
    backgroundColor: '#EFF6FF',
  },
  modeChipText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_700Bold',
    color: '#155DFC',
  },

  // ── Action row ──
  // Figma: margin-top 12 | padding-top 12 | border-top #F1F5F9 | gap 12
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#64748B',
  },
  actionTextDanger: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#EF4444',
  },
  actionSpacer: { flex: 1 },

  // ── Rejection note / applications row / states (added) ──
  rejectionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 10,
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
  },
  rejectionText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#B91C1C',
  },
  applicationsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
  },
  applicationsText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
  },
  busyCard: { opacity: 0.5 },
  retryBtn: { marginTop: 12, paddingHorizontal: 14, paddingVertical: 8 },
  retryText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
  },

  // ── Empty state ──
  emptyState: { alignItems: 'center', paddingVertical: 32 },
  emptyStateText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
  },
});
