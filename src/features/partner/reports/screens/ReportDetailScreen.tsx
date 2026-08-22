// src/features/partner/reports/screens/ReportDetailScreen.tsx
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
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { MOCK_REPORTS } from '../constants/reportsData';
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
  const report = MOCK_REPORTS.find((r) => r.id === id);

  const [response, setResponse] = useState('');
  const [timeline, setTimeline] = useState<ReportTimelineEntry[]>(
    report?.timeline ?? [],
  );

  const canSend = response.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;

    // TODO: wire to API — deliver response to the reporter
    setTimeline((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        title: 'Response sent to reporter',
        actor: 'Base Partner',
        timestamp: 'Just now',
        dotColor: '#275DAD',
      },
    ]);
    setResponse('');
  };

  // ── Not found guard ──
  if (!report) {
    return (
      <ScreenWrapper paddingHorizontal={20} safeTop={false} safeBottom={false}>
        <Text style={styles.notFoundText}>Report not found.</Text>
      </ScreenWrapper>
    );
  }

  const priority = PRIORITY_BADGE[report.priority];
  const status = STATUS_BADGE[report.status];

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      <View style={styles.root}>
        {/* ── Decorative background glows (Figma: radial-gradient + blur) ── */}
        <View style={styles.glow1} />
        <View style={styles.glow2} />
        <View style={styles.glow3} />

        {/* ═══════════════════════════════════════════
            HEADER
            Figma: 385×57 · padding 12/20 · bg rgba(255,255,255,0.9)
            ═══════════════════════════════════════════ */}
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

        {/* ── Scrollable content ── */}
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        >
          {/* ═══════════════════════════════════════════
              1. REPORT INFO CARD
              ═══════════════════════════════════════════ */}
          <View style={styles.sectionMargin}>
            <View style={[styles.card, styles.infoCard]}>
              {/* Reporter info + status badge */}
              <View style={styles.infoHeaderRow}>
                <View style={styles.reporterColumn}>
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
                        onPress={handleSend}
                      >
                        <Ionicons name="send" size={12} color="#FFFFFF" />
                        <Text style={styles.sendButtonText}>Send Response</Text>
                      </Pressable>
                    </LinearGradient>
                  ) : (
                    <View style={[styles.sendButton, styles.sendButtonDisabled]}>
                      <View style={styles.sendButtonInner}>
                        <Ionicons name="send" size={12} color="#FFFFFF" />
                        <Text style={styles.sendButtonText}>Send Response</Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.5)',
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