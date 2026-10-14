// src/features/military/jobs/screens/JobDetailsScreen.tsx

import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Linking,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useJobDetails } from '../hooks/useJobDetails';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ErrorState } from '@/shared/components/ui/ErrorState';

const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: 'Full-time',
  part_time: 'Part-time',
  contract: 'Contract',
};

const WORK_MODE_LABELS: Record<string, string> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  onsite: 'On-Site',
};

// ── Small reusable pieces ───────────────────────────────────────────────────

function GlassCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

function IconCircle({
  name,
}: {
  name: React.ComponentProps<typeof Ionicons>['name'];
}) {
  return (
    <View style={styles.iconCircle}>
      <Ionicons name={name} size={14} color={colors.primary} />
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
  last = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, last && styles.infoRowLast]}>
      <View style={styles.iconCircleWrap}>
        <IconCircle name={icon} />
      </View>

      <View style={styles.infoTextCol}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

function BenefitChip({ label }: { label: string }) {
  return (
    <View style={styles.benefitChip}>
      <Ionicons
        name="checkmark-circle"
        size={12}
        color="#00C950"
      />

      <Text style={styles.benefitText}>{label}</Text>
    </View>
  );
}

// ── Main screen ─────────────────────────────────────────────────────────────

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const {
    job,
    isLoading,
    error,
    refetch,
    isSaved,
    toggleSave,
    hasApplied,
    isApplying,
    handleApply,
  } = useJobDetails(id);
  const { refreshControl } = usePullToRefresh(refetch);

  // ── Loading ─────────────────────────────────────────────────
  if (isLoading) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={styles.notFoundContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </ScreenWrapper>
    );
  }

  // ── Load error (network etc.) ───────────────────────────────
  if (error && !job) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={styles.notFoundContainer}>
          <ErrorState message={error} onRetry={refetch} />
          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  if (!job) {
    return (
      <ScreenWrapper
        paddingHorizontal={0}
        safeTop={false}
        safeBottom={false}
      >
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>
            This job is no longer available
          </Text>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>
              Go Back
            </Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  const initials = job.company
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Real link from the partner. No fake URL is invented when there isn't one.
  const applyUrl = job.applyLink
    ? /^https?:\/\//i.test(job.applyLink)
      ? job.applyLink
      : `https://${job.applyLink}`
    : null;

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <View style={styles.header}>
          <Pressable
            style={styles.iconBtn}
            onPress={() => router.back()}
            hitSlop={8}
          >
            <Ionicons
              name="arrow-back"
              size={17}
              color={colors.primary}
            />
          </Pressable>

          <Text style={styles.headerTitle}>
            Job Details
          </Text>

          <Pressable
            style={styles.iconBtn}
            onPress={toggleSave}
            hitSlop={8}
          >
            <Ionicons
              name={
                isSaved
                  ? 'bookmark'
                  : 'bookmark-outline'
              }
              size={17}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {/* ── Company Card ───────────────────────────────────── */}
        <GlassCard>
          <View style={styles.companyRow}>
            {/* Gradient Avatar */}
            {job.companyLogoUrl ? (
              <Image
                source={{ uri: job.companyLogoUrl }}
                style={[styles.companyAvatar, styles.companyLogoImage]}
              />
            ) : (
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.companyAvatar}
              >
                <Text style={styles.companyInitials}>
                  {initials}
                </Text>
              </LinearGradient>
            )}

            {/* Company Info */}
            <View style={styles.companyInfoCol}>
              {/* Company name + Verified badge */}
              <View style={styles.companyNameRow}>
                <Text
                  style={styles.companyName}
                  numberOfLines={1}
                >
                  {job.company}
                </Text>

                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="shield-checkmark"
                    size={8}
                    color={colors.primary}
                  />

                  <Text style={styles.verifiedText}>
                    Verified
                  </Text>
                </View>
              </View>

              {/* Job title */}
              <Text
                style={styles.companyJobTitle}
                numberOfLines={2}
              >
                {job.title}
              </Text>

              {/* Badges */}
              <View style={styles.badgesRow}>
                {/* Work mode */}
                <View style={styles.remoteBadge}>
                  <Text style={styles.remoteBadgeText}>
                    {WORK_MODE_LABELS[job.workMode] ??
                      job.workMode}
                  </Text>
                </View>

                {/* Military Friendly */}
                {job.isMilitaryFriendly && (
                  <View style={styles.milBadge}>
                    <Ionicons
                      name="star"
                      size={8}
                      color="#8B6914"
                    />

                    <Text style={styles.milBadgeText}>
                      Military Friendly
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </GlassCard>

        {/* ── Job Information Card ───────────────────────────── */}
        <GlassCard style={styles.cardMargin}>
          <Text style={styles.cardTitle}>
            Job Information
          </Text>

          <InfoRow
            icon="briefcase-outline"
            label="Position"
            value={job.title}
          />

          <InfoRow
            icon="document-text-outline"
            label="Employment Type"
            value={
              JOB_TYPE_LABELS[job.jobType] ??
              job.jobType
            }
          />

          <InfoRow
            icon="laptop-outline"
            label="Work Mode"
            value={
              WORK_MODE_LABELS[job.workMode] ??
              job.workMode
            }
          />

          <InfoRow
            icon="business-outline"
            label="Industry"
            value={job.industry}
          />

          <InfoRow
            icon="location-outline"
            label="Location"
            value={
              job.location
                ? job.location
                : job.workMode === 'remote'
                  ? 'Remote (Anywhere)'
                  : 'Not specified'
            }
          />

          <InfoRow
            icon="cash-outline"
            label="Salary"
            value={job.salaryDisplay}
          />

          <InfoRow
            icon="ribbon-outline"
            label="Experience"
            value={job.experience ?? 'Not specified'}
            last
          />
        </GlassCard>

        {/* ── Job Description Card ───────────────────────────── */}
        <GlassCard style={styles.cardMargin}>
          <Text style={styles.cardTitle}>
            Job Description
          </Text>

          <Text style={styles.description}>
            {job.description}
          </Text>
        </GlassCard>

        {/* ── Benefits Card ──────────────────────────────────── */}
        <GlassCard style={styles.cardMargin}>
          <Text style={styles.cardTitle}>
            Benefits &amp; Perks
          </Text>

          <View style={styles.benefitsGrid}>
            {job.benefits.map((benefit, index) => (
              <BenefitChip
                key={index}
                label={benefit}
              />
            ))}
          </View>
        </GlassCard>

        {/* ── Application Card ───────────────────────────────── */}
        <View style={styles.applicationOuter}>
          <GlassCard style={styles.cardMargin}>
            <Text style={styles.cardTitle}>
              Application
            </Text>

            {/* Deadline */}
            <View style={styles.deadlineRow}>
              <View style={styles.deadlineLeft}>
                <Ionicons
                  name="calendar-outline"
                  size={13}
                  color="#EF4444"
                />

                <Text style={styles.deadlineText}>
                  Deadline:{' '}
                  {job.applicationDeadline ?? 'Open until filled'}
                </Text>
              </View>
            </View>

            {/* Apply Link (only when the partner provided one) */}
            {applyUrl && (
              <Pressable
                style={styles.linkPill}
                onPress={() =>
                  Linking.openURL(applyUrl).catch(() => {})
                }
              >
                <Ionicons
                  name="link-outline"
                  size={13}
                  color={colors.primaryLight}
                />

                <Text
                  style={styles.linkText}
                  numberOfLines={1}
                >
                  {applyUrl.replace(/^https?:\/\//i, '')}
                </Text>
              </Pressable>
            )}

            {/* Apply Button */}
            <Pressable
              onPress={handleApply}
              disabled={hasApplied || isApplying}
              accessibilityRole="button"
              accessibilityState={{ disabled: hasApplied || isApplying }}
              style={[styles.applyBtnWrap, hasApplied && styles.applyBtnDone]}
            >
              <LinearGradient
                colors={
                  hasApplied
                    ? ['#00A63E', '#008236']
                    : ['#163B73', '#275DAD']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.applyBtn}
              >
                {isApplying ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.applyBtnText}>
                    {hasApplied ? '✓ Applied' : 'Apply Now →'}
                  </Text>
                )}
              </LinearGradient>
            </Pressable>
          </GlassCard>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenWrapper>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  // ── Scroll ──────────────────────────────────────────────────
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  // ── Header ──────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 12,
  },

  headerTitle: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.425,
    color: colors.primary,
  },

  iconBtn: {
    width: 36,
    height: 36,

    borderRadius: 999,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,

    elevation: 2,
  },

  // ── Glass Card ──────────────────────────────────────────────
  glassCard: {
    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',

    borderRadius: 16,

    padding: 16,

    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 24,

    elevation: 3,
  },

  cardMargin: {
    marginTop: 16,
  },

  cardTitle: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: colors.primary,
    marginBottom: 4,
  },

  // ── Company Card ────────────────────────────────────────────
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  companyLogoImage: {
    backgroundColor: '#F1F5F9',
  },
  companyAvatar: {
    width: 62,
    height: 64,

    borderRadius: 16,

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 15,

    elevation: 4,
  },

  companyInitials: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },

  companyInfoCol: {
    flex: 1,
    gap: 4,
  },

  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  companyName: {
    flex: 1,

    fontSize: 17,
    fontFamily: 'Inter_900Black',
    color: colors.primary,
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,

    backgroundColor: 'rgba(22,59,115,0.1)',

    borderRadius: 999,

    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  verifiedText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
  },

  companyJobTitle: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#4A5565',
    lineHeight: 21,
  },

  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 6,
  },

  remoteBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 999,

    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  remoteBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#008236',
  },

  milBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,

    backgroundColor: 'rgba(244,197,66,0.2)',

    borderRadius: 999,

    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  milBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#8B6914',
  },

  // ── Info Rows ───────────────────────────────────────────────
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,

    paddingVertical: 12,

    borderBottomWidth: 1,
    borderBottomColor: 'rgba(22,59,115,0.06)',
  },

  infoRowLast: {
    borderBottomWidth: 0,
  },

  iconCircleWrap: {
    paddingTop: 2,
  },

  iconCircle: {
    width: 32,
    height: 32,

    borderRadius: 16,

    backgroundColor: 'rgba(22,59,115,0.08)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  infoTextCol: {
    flex: 1,
    gap: 2,
  },

  infoLabel: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: colors.textMuted,
    lineHeight: 16,
  },

  infoValue: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    lineHeight: 16,
  },

  // ── Description ─────────────────────────────────────────────
  description: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#4A5565',
    lineHeight: 21,

    paddingTop: 8,
  },

  // ── Benefits ────────────────────────────────────────────────
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,

    paddingTop: 12,
  },

  benefitChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    backgroundColor: 'rgba(22,59,115,0.06)',

    borderRadius: 20,

    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  benefitText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    lineHeight: 16,
  },

  // ── Application ────────────────────────────────────────────
  applicationOuter: {
    marginBottom: 50,
  },

  deadlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingTop: 12,
    paddingBottom: 12,
  },

  deadlineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  deadlineText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    lineHeight: 18,
  },

  linkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    backgroundColor: 'rgba(22,59,115,0.06)',

    borderRadius: 20,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginBottom: 12,
  },

  linkText: {
    flex: 1,

    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.primaryLight,
    lineHeight: 18,
  },

  applyBtnWrap: {
    borderRadius: 16,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 15,

    elevation: 4,
  },

  applyBtnDone: {
    opacity: 0.92,
  },

  applyBtn: {
    paddingVertical: 16,

    alignItems: 'center',
    justifyContent: 'center',
  },

  applyBtnText: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  // ── Not Found ───────────────────────────────────────────────
  notFoundContainer: {
    flex: 1,

    justifyContent: 'center',
    alignItems: 'center',

    gap: 12,

    backgroundColor: colors.background,
  },

  notFoundText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },

  goBack: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },

  bottomSpacer: {
    height: 40,
  },
});