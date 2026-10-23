// src/features/partner/reports/screens/ReportsScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReports } from '../hooks/useReports';
import ReportCardSkeleton from '../components/ReportCard.skeleton';
import { REPORT_FILTERS } from '../constants/reportsData';
import {
  PartnerReport,
  ReportPriority,
  ReportStatus,
  ReportType,
} from '../types/report.types';
import { ScreenWrapper } from '@/shared/components';

// ─────────────────────────────────────────────────────────────
// Badge color maps (exact Figma values — shared with ReportDetailScreen)
// ─────────────────────────────────────────────────────────────

const PRIORITY_BADGE: Record<ReportPriority, { bg: string; text: string }> = {
  High: { bg: '#FFE2E2', text: '#E7000B' },
  Normal: { bg: '#DBEAFE', text: '#155DFC' },
  Low: { bg: '#F1F5F9', text: '#62748E' },
};

const STATUS_BADGE: Record<ReportStatus, { bg: string; text: string }> = {
  Pending: { bg: '#FEF3C6', text: '#BB4D00' },
  Resolved: { bg: '#DCFCE7', text: '#008236' },
};

type FilterValue = 'All' | ReportType;

export default function ReportsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    view,
    setView,
    reports,
    stats: REPORT_STATS,
    busyId,
    resolveReport,
    archiveReport,
    restoreReport,
    loading,
    error,
    refetch,
  } = useReports();
  const { refreshControl } = usePullToRefresh(refetch);

  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const filteredReports = useMemo(() => {
    if (activeFilter === 'All') return reports;
    return reports.filter((r) => r.type === activeFilter);
  }, [reports, activeFilter]);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* ── Decorative background glows (Figma: radial-gradient + blur) ── */}


      {/* ═══════════════════════════════════════════
          HEADER
          Figma: 385×57 · padding 12/20 · bg rgba(255,255,255,0.9)
          border-bottom: 1px solid rgba(255,255,255,0.5)
          ═══════════════════════════════════════════ */}


      {/* ── Scrollable content ── */}
      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
              <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Reports</Text>
        </View>
      </View>
        {/* Active / Archived */}
        <View style={styles.chipsRow}>
          {(['active', 'archived'] as const).map((v) => {
            const isActive = v === view;
            const label = v === 'active' ? 'Active' : 'Archived';
            return isActive ? (
              <LinearGradient
                key={v}
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.chipActive}
              >
                <Pressable style={styles.chipPressable} onPress={() => setView(v)}>
                  <Text style={styles.chipTextActive}>{label}</Text>
                </Pressable>
              </LinearGradient>
            ) : (
              <Pressable key={v} style={styles.chip} onPress={() => setView(v)}>
                <Text style={styles.chipText}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* ═══════════════════════════════════════════
            STATS ROW — 3 cards: Pending / Resolved / High Priority
            Figma: margin padding 16/20/0 · grid 345×71.5
            ═══════════════════════════════════════════ */}
        {view === 'active' ? (
        <View style={styles.statsMargin}>
          <View style={styles.statsGrid}>
            <View style={styles.statCardPending}>
              <StatCard value={REPORT_STATS.pending} label="Pending" color="#F59E0B" />
            </View>
            <View style={styles.statCardResolved}>
              <StatCard value={REPORT_STATS.resolved} label="Resolved" color="#22C55E" />
            </View>
            <View style={styles.statCardHighPriority}>
              <StatCard
                value={REPORT_STATS.highPriority}
                label="High Priority"
                color="#EF4444"
              />
            </View>
          </View>
        </View>
        ) : null}

        {/* ═══════════════════════════════════════════
            FILTER CHIPS
            Figma: padding 16/20/0 · gap 8 · height 46.5
            ═══════════════════════════════════════════ */}
        <View style={styles.chipsRow}>
          {REPORT_FILTERS.map((filter) => {
            const isActive = filter === activeFilter;
            return isActive ? (
              <LinearGradient
                key={filter}
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.chipActive}
              >
                <Pressable
                  style={styles.chipPressable}
                  onPress={() => setActiveFilter(filter as FilterValue)}
                >
                  <Text style={styles.chipTextActive}>{filter}</Text>
                </Pressable>
              </LinearGradient>
            ) : (
              <Pressable
                key={filter}
                style={styles.chip}
                onPress={() => setActiveFilter(filter as FilterValue)}
              >
                <Text style={styles.chipText}>{filter}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* ═══════════════════════════════════════════
            REPORT CARDS LIST
            Figma: padding 16/20/0 · each card margin-top 12
            ═══════════════════════════════════════════ */}
        <View style={styles.listContainer}>
          {loading ? (
            <>
              <ReportCardSkeleton />
              <ReportCardSkeleton />
              <ReportCardSkeleton />
            </>
          ) : error && reports.length === 0 ? (
            <View style={styles.stateBox}>
              <Ionicons name="cloud-offline-outline" size={28} color="#90A1B9" />
              <Text style={styles.stateTitle}>Couldn't load reports</Text>
              <Text style={styles.stateText}>{error}</Text>
            </View>
          ) : filteredReports.length === 0 ? (
            <View style={styles.stateBox}>
              <Ionicons name="flag-outline" size={28} color="#90A1B9" />
              <Text style={styles.stateTitle}>
                {view === 'archived' ? 'No archived reports' : 'No reports'}
              </Text>
              <Text style={styles.stateText}>
                {view === 'archived'
                  ? 'Reports you archive will show up here.'
                  : activeFilter === 'All'
                    ? 'Reports about listings near your installation will appear here.'
                    : 'No reports match this filter.'}
              </Text>
            </View>
          ) : (
            filteredReports.map((report, index) => (
              <View
                key={report.id}
                style={index === 0 ? undefined : styles.cardMarginTop}
              >
                <ReportCard
                  report={report}
                  busy={busyId === report.id}
                  onOpen={() =>
                    router.push(`/(partner)/reports/${report.id}` as any)
                  }
                  onResolve={() => void resolveReport(report.id)}
                  onArchive={() => void archiveReport(report.id)}
                  onRestore={() => void restoreReport(report.id)}
                />
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ═══════════════════════════════════════════════════════════════
// STAT CARD — Figma: 109.66×71.5 · bg rgba(255,255,255,0.8)
// ═══════════════════════════════════════════════════════════════

function StatCard({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════════
// REPORT CARD — Figma: 345×~199-218 · bg rgba(255,255,255,0.8)
// ═══════════════════════════════════════════════════════════════

function ReportCard({
  report,
  busy,
  onOpen,
  onResolve,
  onArchive,
  onRestore,
}: {
  report: PartnerReport;
  busy: boolean;
  onOpen: () => void;
  onResolve: () => void;
  onArchive: () => void;
  onRestore: () => void;
}) {
  const priority = PRIORITY_BADGE[report.priority];
  const status = STATUS_BADGE[report.status];
  const isResolved = report.status === 'Resolved';

  return (
    <View style={styles.card}>
      <View style={styles.cardInner}>
        {/* Reporter info + status badge */}
        <View style={styles.infoHeaderRow}>
          <View style={styles.reporterColumn}>
            <Text style={styles.reporterName}>{report.reporterName}</Text>
            <Text style={styles.reporterMeta}>
              {report.date} · {report.location}
            </Text>
          </View>

          <View style={styles.badgeGroup}>
            <View style={[styles.badge, { backgroundColor: priority.bg }]}>
              <Text style={[styles.badgeText, { color: priority.text }]}>
                {report.priority}
              </Text>
            </View>
            <View style={[styles.badge, { backgroundColor: status.bg }]}>
              <Text style={[styles.badgeText, { color: status.text }]}>
                {report.status}
              </Text>
            </View>
          </View>
        </View>

        {/* Type badge */}
        <View style={styles.typeBadgeRow}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeBadgeText}>{report.type}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionWrap}>
          <Text style={styles.description} numberOfLines={2}>
            {report.description}
          </Text>
        </View>

        {/* Actions row */}
        <View style={styles.actionsWrap}>
          <View style={[styles.actionsBorder, busy && styles.actionsBusy]}>
            <Pressable
              style={[styles.actionBtn, styles.actionBtnOpenRow]}
              onPress={onOpen}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel="Open report"
            >
              <Ionicons name="eye-outline" size={11} color="#275DAD" />
              <Text style={styles.actionTextOpen}>Open</Text>
            </Pressable>

            {report.archived ? (
              <Pressable
                style={[styles.actionBtn, styles.actionBtnArchiveRow]}
                onPress={onRestore}
                disabled={busy}
                accessibilityRole="button"
                accessibilityLabel="Restore report"
              >
                <Ionicons name="arrow-undo-outline" size={11} color="#94A3B8" />
                <Text style={styles.actionTextArchive}>Restore</Text>
              </Pressable>
            ) : (
              <>
                {isResolved ? (
                  <View style={[styles.actionBtn, styles.actionBtnResolvedRow]}>
                    <Text style={styles.actionTextResolved}>Resolved</Text>
                    <Ionicons name="checkmark-circle-outline" size={11} color="#22C55E" />
                  </View>
                ) : (
                  <Pressable
                    style={[styles.actionBtn, styles.actionBtnResolveRow]}
                    onPress={onResolve}
                    disabled={busy}
                    accessibilityRole="button"
                    accessibilityLabel="Resolve report"
                  >
                    <Ionicons name="checkmark-outline" size={11} color="#22C55E" />
                    <Text style={styles.actionTextResolve}>Resolve</Text>
                  </Pressable>
                )}
                <Pressable
                  style={[styles.actionBtn, styles.actionBtnArchiveRow]}
                  onPress={onArchive}
                  disabled={busy}
                  accessibilityRole="button"
                  accessibilityLabel="Archive report"
                >
                  <Ionicons name="archive-outline" size={11} color="#94A3B8" />
                  <Text style={styles.actionTextArchive}>Archive</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // =========================================================
  // ROOT — Figma: linear-gradient(180deg, #FAFBFC 0%, #EEF5FC 100%)
  // =========================================================
  root: {
    flex: 1,

  },

  // Decorative glows (approximate Figma radial-gradient blobs)
  glow1: {
    position: 'absolute',
    width: 220,
    height: 220,
    left: '50%',
    marginLeft: -110 + 27.5, // roughly matches left:195 on 385 width
    top: 80,
    backgroundColor: 'rgba(39, 93, 173, 0.08)',
    borderRadius: 110,
  },
  glow2: {
    position: 'absolute',
    width: 180,
    height: 180,
    left: -30,
    top: 444,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
    borderRadius: 90,
  },
  glow3: {
    position: 'absolute',
    width: 140,
    height: 140,
    left: '28%',
    top: 320,
    backgroundColor: 'rgba(244, 197, 66, 0.04)',
    borderRadius: 70,
  },

  scroll: {
    flex: 1,
  },

  // =========================================================
  // HEADER — Figma: 385×57 · padding 12/20
  // bg: rgba(255,255,255,0.9) · border-bottom rgba(255,255,255,0.5)
  // =========================================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
  },

  // =========================================================
  // STATS ROW — Figma: margin padding 16/20/0 · grid w:345 h:71.5
  // =========================================================
  statsMargin: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  statsGrid: {
    width: '100%',
    height: 71.5,
    position: 'relative',
  },
  statCardPending: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '31.785%', // 109.66 / 345
    height: 71.5,
  },
  statCardResolved: {
    position: 'absolute',
    left: '34.104%', // 117.66 / 345
    top: 0,
    width: '31.788%', // 109.67 / 345
    height: 71.5,
  },
  statCardHighPriority: {
    position: 'absolute',
    left: '68.212%', // 235.33 / 345
    top: 0,
    width: '31.785%',
    height: 71.5,
  },
  statCard: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,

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
    fontWeight: '900',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 9,
    lineHeight: 14,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    textAlign: 'center',
    color: '#62748E',
    paddingTop: 2,
  },

  // =========================================================
  // FILTER CHIPS — Figma: padding 16/20/0 · gap 8 · height 46.5
  // =========================================================
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderRadius: 9999,
    overflow: 'hidden',
  },
  chipPressable: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#62748E',
  },
  chipTextActive: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#FFFFFF',
  },

  // =========================================================
  // LIST — Figma: padding 16/20/0
  // =========================================================
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  cardMarginTop: {
    paddingTop: 12,
  },

  // =========================================================
  // REPORT CARD — Figma: w:345 · bg rgba(255,255,255,0.8)
  // border rgba(255,255,255,0.5) · shadow 0/4/24 rgba(22,59,115,0.09)
  // =========================================================
  card: {
    width: '100%',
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
  cardInner: {
    padding: 16,
  },

  infoHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
    paddingBottom: 8,
  },
  reporterColumn: {
    flexShrink: 1,
  },
  reporterName: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#1D293D',
  },
  reporterMeta: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#90A1B9',
  },
  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 9999,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
  },

  typeBadgeRow: {
    flexDirection: 'row',
  },
  typeBadge: {
    paddingVertical: 1,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 9999,
  },
  typeBadgeText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
  },

  descriptionWrap: {
    paddingTop: 8,
  },
  description: {
    fontSize: 12,
    lineHeight: 20,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#45556C',
  },

  actionsWrap: {
    paddingTop: 12,
  },
  actionsBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  actionsBusy: { opacity: 0.5 },
  stateBox: { alignItems: 'center', gap: 6, paddingVertical: 40, paddingHorizontal: 24 },
  stateTitle: { fontSize: 14, fontFamily: 'Inter_700Bold', color: '#45556C' },
  stateText: { fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular', color: '#90A1B9', textAlign: 'center' },
  actionBtnOpenRow: {},
  actionBtnResolveRow: {},
  actionBtnArchiveRow: {},
  actionBtnResolvedRow: {},
  actionTextOpen: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#275DAD',
  },
  actionTextResolve: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#22C55E',
  },
  actionTextResolved: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#22C55E',
  },
  actionTextArchive: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    textAlign: 'center',
    color: '#94A3B8',
  },
});
