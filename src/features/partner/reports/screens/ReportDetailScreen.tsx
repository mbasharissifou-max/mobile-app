// src/features/partner/reports/screens/ReportDetailScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import {
  useArchivePartnerReportMutation,
  useGetPartnerReportQuery,
  useResolvePartnerReportMutation,
  useRespondToReportMutation,
  useUnarchivePartnerReportMutation,
} from '../services/partnerReportsApi';
import { mapReport } from '../hooks/reportMappers';
import { useToast } from '../../../../shared/hooks/useToast';
import { extractErrorMessage } from '../../../../shared/utils/apiError';
import {
  ReportPriority,
  ReportStatus,
  ReportTimelineEntry,
} from '../types/report.types';

// ─────────────────────────────────────────────────────────────
// Badge color maps (exact Figma values)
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

export default function ReportDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Same lookup pattern as EditResourceScreen
  const toast = useToast();
  const {
    data: reportData,
    refetch,
    isLoading,
    isError,
    error: loadError,
  } = useGetPartnerReportQuery(String(id ?? ''), { skip: !id });
  const { refreshControl } = usePullToRefresh(refetch);
  const report = reportData ? mapReport(reportData) : undefined;
  const [respond] = useRespondToReportMutation();
  const [resolve] = useResolvePartnerReportMutation();
  const [archive] = useArchivePartnerReportMutation();
  const [unarchive] = useUnarchivePartnerReportMutation();
  const [response, setResponse] = useState('');
  const [sending, setSending] = useState(false);
  const [acting, setActing] = useState(false);
  const timeline: ReportTimelineEntry[] = report?.timeline ?? [];

  const canSend = response.trim().length > 0 && !sending;

  const handleSend = async () => {
    if (!canSend || !report) return;
    setSending(true);
    try {
      await respond({ id: report.id, message: response.trim() }).unwrap();
      setResponse('');
      toast.success('Response sent', 'The reporter has been notified.');
    } catch (e) {
      toast.error('Could not send response', extractErrorMessage(e, 'Please try again.'));
    } finally {
      setSending(false);
    }
  };

  const runAction = async (action: () => Promise<unknown>, okTitle: string, okText: string, failTitle: string) => {
    if (acting) return;
    setActing(true);
    try {
      await action();
      toast.success(okTitle, okText);
    } catch (e) {
      toast.error(failTitle, extractErrorMessage(e, 'Please try again.'));
    } finally {
      setActing(false);
    }
  };

  // ── Loading / not found guard ──
  if (!report) {
    return (
      <ScreenWrapper keyboardAware paddingHorizontal={20} safeTop={false} safeBottom={false}>
        <View style={styles.guardBox}>
          {isLoading ? (
            <ActivityIndicator color="#163B73" />
          ) : (
            <>
              <Text style={styles.notFoundText}>
                {isError ? extractErrorMessage(loadError, "Couldn't load this report.") : 'Report not found.'}
              </Text>
              <View style={styles.guardActions}>
                {isError ? (
                  <Pressable style={styles.guardBtn} onPress={() => void refetch()}>
                    <Text style={styles.guardBtnText}>Try again</Text>
                  </Pressable>
                ) : null}
                <Pressable style={styles.guardBtn} onPress={() => router.back()}>
                  <Text style={styles.guardBtnText}>Go back</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </ScreenWrapper>
    );
  }

  const priority = PRIORITY_BADGE[report.priority];
  const status = STATUS_BADGE[report.status];

  return (
    <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}> 
      <View style={styles.root}>
        {/* ── Decorative background glows (Figma: radial-gradient + blur) ── */}
  

        {/* ═══════════════════════════════════════════
            HEADER
            Figma: 385×57 · padding 12/20 · bg rgba(255,255,255,0.9)
            ═══════════════════════════════════════════ */}
    
        {/* ── Scrollable content ── */}
        <ScrollView
          style={styles.scroll}
          refreshControl={refreshControl}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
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
            <Text style={styles.headerTitle}>Report Details</Text>
          </View>

          {/* Priority badge (header right) */}
          <View style={[styles.badge, { backgroundColor: priority.bg }]}>
            <Text style={[styles.badgeText, { color: priority.text }]}>
              {report.priority}
            </Text>
          </View>
        </View>

          {/* ═══════════════════════════════════════════
              1. REPORT INFO CARD
              ═══════════════════════════════════════════ */}
          <View style={styles.sectionMargin}>
            <View style={[styles.card, styles.infoCard]}>
              {/* Reporter info + status badge */}
              <View style={styles.infoHeaderRow}>
                <View>
                  <Text style={styles.reporterName}>{report.reporterName}</Text>
                  <Text style={styles.reporterMeta}>
                    {report.location} · {report.date}
                  </Text>
                </View>

                <View style={[styles.badge, { backgroundColor: status.bg }]}>
                  <Text style={[styles.badgeText, { color: status.text }]}>
                    {report.status}
                  </Text>
                </View>
              </View>

              {/* Type badge */}
              <View style={styles.typeBadgeRow}>
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>{report.type} Report</Text>
                </View>
              </View>

              {/* Description */}
              <Text style={styles.description}>{report.description}</Text>
            </View>
          </View>

          {/* ═══════════════════════════════════════════
              2. ACTIVITY TIMELINE
              ═══════════════════════════════════════════ */}
          <View style={styles.sectionMargin}>
            <View style={styles.sectionLabelMargin}>
              <Text style={styles.sectionLabelText}>Activity Timeline</Text>
            </View>

            <View style={styles.sectionCardMargin}>
              <View style={styles.card}>
                {timeline.map((entry, index) => {
                  const isLast = index === timeline.length - 1;
                  return (
                    <View
                      key={entry.id}
                      style={[
                        styles.timelineItem,
                        !isLast && styles.timelineItemBordered,
                      ]}
                    >
                      {/* Indicator: dot + connector line */}
                      <View style={styles.timelineIndicator}>
                        <View
                          style={[
                            styles.timelineDot,
                            { backgroundColor: entry.dotColor },
                          ]}
                        />
                        {!isLast && <View style={styles.timelineLine} />}
                      </View>

                      {/* Content */}
                      <View style={styles.timelineContent}>
                        <Text style={styles.timelineTitle}>{entry.title}</Text>
                        <Text style={styles.timelineMeta}>
                          {entry.actor} · {entry.timestamp}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          {/* ═══════════════════════════════════════════
              3. SEND RESPONSE TO REPORTER
              ═══════════════════════════════════════════ */}
          <View style={styles.sectionMargin}>
            <View style={styles.sectionLabelMargin}>
              <Text style={styles.sectionLabelText}>
                Send Response to Reporter
              </Text>
            </View>

            <View style={styles.sectionCardMargin}>
              <View style={[styles.card, styles.responseCard]}>
                <TextInput
                  style={styles.responseInput}
                  value={response}
                  onChangeText={setResponse}
                  placeholder="Type your response to the family…"
                  placeholderTextColor="#90A1B9"
                  maxLength={1000}
                  editable={!sending}
                  multiline
                  textAlignVertical="top"
                />

                <View style={styles.responseFooter}>
                  {canSend ? (
                    <LinearGradient
                      colors={['#163B73', '#275DAD']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.sendButton}
                    >
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Send response"
                        style={styles.sendButtonInner}
                        onPress={() => void handleSend()}
                      >
                        <Ionicons name="send" size={12} color="#FFFFFF" />
                        <Text style={styles.sendButtonText}>Send Response</Text>
                      </Pressable>
                    </LinearGradient>
                  ) : (
                    <View style={[styles.sendButton, styles.sendButtonDisabled]}>
                      <View style={styles.sendButtonInner}>
                        {sending ? (
                          <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                          <Ionicons name="send" size={12} color="#FFFFFF" />
                        )}
                        <Text style={styles.sendButtonText}>{sending ? 'Sending…' : 'Send Response'}</Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>

          {/* ═══════════════════════════════════════════
              4. RESOLVE / ARCHIVE
              ═══════════════════════════════════════════ */}
          <View style={styles.sectionMargin}>
            {report.status === 'Pending' && !report.archived ? (
              <Pressable
                style={[styles.actionPrimary, acting && styles.actionDisabled]}
                disabled={acting}
                accessibilityRole="button"
                accessibilityLabel="Mark as resolved"
                onPress={() =>
                  void runAction(
                    () => resolve(report.id).unwrap(),
                    'Report resolved',
                    'The reporter has been notified.',
                    'Could not resolve report',
                  )
                }
              >
                <Ionicons name="checkmark-circle-outline" size={16} color="#FFFFFF" />
                <Text style={styles.actionPrimaryText}>Mark as Resolved</Text>
              </Pressable>
            ) : null}
            <Pressable
              style={[styles.actionSecondary, acting && styles.actionDisabled]}
              disabled={acting}
              accessibilityRole="button"
              accessibilityLabel={report.archived ? 'Restore report' : 'Archive report'}
              onPress={() =>
                void runAction(
                  () => (report.archived ? unarchive(report.id).unwrap() : archive(report.id).unwrap()),
                  report.archived ? 'Report restored' : 'Report archived',
                  report.archived ? 'It is back in your active reports.' : 'You can find it under Archived.',
                  report.archived ? 'Could not restore report' : 'Could not archive report',
                )
              }
            >
              <Ionicons name={report.archived ? 'arrow-undo-outline' : 'archive-outline'} size={16} color="#62748E" />
              <Text style={styles.actionSecondaryText}>{report.archived ? 'Restore Report' : 'Archive Report'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  guardBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  guardActions: { flexDirection: 'row', gap: 10 },
  guardBtn: {
    paddingHorizontal: 18,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guardBtnText: { fontFamily: 'Inter_700Bold', fontSize: 12, color: '#163B73' },
  actionPrimary: {
    height: 46,
    borderRadius: 16,
    backgroundColor: '#16A34A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionPrimaryText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: '#FFFFFF' },
  actionSecondary: {
    marginTop: 10,
    height: 46,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionSecondaryText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: '#45556C' },
  actionDisabled: { opacity: 0.5 },
  // ═══════════════════════════════════════════
  // ROOT + BACKGROUND GLOWS
  // ═══════════════════════════════════════════
  root: {
    flex: 1,
    overflow: 'hidden',
  },
  glow1: {
    position: 'absolute',
    width: 220,
    height: 220,
    right: -30,
    top: 80,
    borderRadius: 110,
    backgroundColor: 'rgba(39, 93, 173, 0.1)',
  },
  glow2: {
    position: 'absolute',
    width: 180,
    height: 180,
    left: -30,
    top: 444,
    borderRadius: 90,
    backgroundColor: 'rgba(22, 59, 115, 0.07)',
  },
  glow3: {
    position: 'absolute',
    width: 140,
    height: 140,
    left: '28%',
    top: 320,
    borderRadius: 70,
    backgroundColor: 'rgba(244, 197, 66, 0.05)',
  },

  // ═══════════════════════════════════════════
  // HEADER
  // Figma: 385×57 · padding 12/20
  // bg rgba(255,255,255,0.9) · border-bottom 1px
  // ═══════════════════════════════════════════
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
    borderRadius: 16,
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
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
  },

  // ═══════════════════════════════════════════
  // SHARED: BADGES
  // Figma: padding 2/8 · radius full · 10/15
  // ═══════════════════════════════════════════
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  badgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
  },

  // ═══════════════════════════════════════════
  // SECTIONS
  // ═══════════════════════════════════════════
  scroll: { flex: 1 },
  sectionMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabelMargin: {
    paddingHorizontal: 4,
  },
  sectionLabelText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
  },
  sectionCardMargin: {
    paddingTop: 8,
  },

  // Glass card
  // Figma: bg rgba(255,255,255,0.8) · border rgba(255,255,255,0.5)
  // shadow 0/4/24 rgba(22,59,115,0.09) · radius 16
  card: {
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

  // ── Report info card ──
  infoCard: {
    padding: 16,
  },
  infoHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 12,
    gap: 8,
  },
  reporterName: {
    fontFamily: 'Inter_900Black',
    fontSize: 16,
    lineHeight: 24,
    color: '#1D293D',
  },
  reporterMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    color: '#90A1B9',
  },
  typeBadgeRow: {
    height: 24,
    justifyContent: 'center',
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    height: 18,
    borderRadius: 9999,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    justifyContent: 'center',
  },
  typeBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    color: '#163B73',
  },
  description: {
    marginTop: 12,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 21,
    color: '#314158',
  },

  // ── Timeline ──
  // Figma: padding 12/16 · gap 12 · divider rgba(241,245,249,0.6)
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  timelineItemBordered: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  timelineIndicator: {
    width: 12,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 2,
  },
  timelineLine: {
    width: 1,
    flex: 1,
    minHeight: 16,
    marginTop: 4,
    backgroundColor: '#E2E8F0',
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 4,
  },
  timelineTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#1D293D',
  },
  timelineMeta: {
    marginTop: 2,
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
  },

  // ── Response card ──
  responseCard: {
    padding: 16,
  },
  responseInput: {
    minHeight: 63,
    padding: 0,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 21,
    color: '#1D293D',
    textAlignVertical: 'top',
  },
  responseFooter: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  sendButton: {
    height: 34,
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    backgroundColor: '#CBD5E1',
  },
  sendButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: '100%',
    paddingHorizontal: 16,
  },
  sendButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#FFFFFF',
  },

  notFoundText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#90A1B9',
    marginTop: 40,
  },
});
