import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '@/shared/context/AuthContext';

import { useVerification } from '../hooks/useVerification';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

export default function VerificationScreen() {
  const router = useRouter();

  const { logout } = useAuth();
  const {
    status,
    rejectionReason,
    uploadedDocs,
    steps,
    documents,
    overallProgress,
    handleUpload,
    handleSubmitVerification,
    refetch,
  } = useVerification();
  const { refreshControl } = usePullToRefresh(refetch);

  const completedDocuments = documents.filter(
    (doc) => doc.isUploaded
  ).length;

  const documentProgress =
    documents.length > 0
      ? completedDocuments / documents.length
      : 0;

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      {/* ── HEADER ───────────────────────────────────────────── */}
  

      {/* ── BODY ─────────────────────────────────────────────── */}
      <ScrollView
        style={s.scroll}
        refreshControl={refreshControl}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
            <View style={s.header}>
        <View style={s.headerLeft}>
          <Pressable
            onPress={() => (status && status !== 'approved' ? undefined : router.back())}
            style={[s.backButton, status && status !== 'approved' ? { opacity: 0 } : null]}
            hitSlop={8}
          >
            <Ionicons
              name="arrow-back"
              size={18}
              color="#163B73"
            />
          </Pressable>

          <Text style={s.headerTitle}>
            Verification
          </Text>
        </View>
      </View>
        {status === 'rejected' ? (
          <View style={s.rejectCard}>
            <View style={s.rejectHeader}>
              <Ionicons name="alert-circle" size={18} color="#DC2626" />
              <Text style={s.rejectTitle}>Your verification was not approved</Text>
            </View>
            <Text style={s.rejectReason}>
              {rejectionReason?.trim() || 'No reason was given. Please contact support if you need details.'}
            </Text>
            <Text style={s.rejectHint}>
              Upload corrected or additional documents below, then resubmit for review.
            </Text>
          </View>
        ) : status === 'pending' ? (
          <View style={[s.rejectCard, s.pendingCard]}>
            <View style={s.rejectHeader}>
              <Ionicons name="time-outline" size={18} color="#D97706" />
              <Text style={[s.rejectTitle, { color: '#B45309' }]}>Under review</Text>
            </View>
            <Text style={s.rejectHint}>
              Our team is reviewing your documents. You will get a notification as soon as it is decided.
              You can still add documents below.
            </Text>
          </View>
        ) : null}

        {/* ── Verification Status ───────────────────────────── */}
        <View style={s.statusCard}>
          <View style={s.statusHeader}>
            <View>
              <Text style={s.statusTitle}>
                Verification Status
              </Text>

              <Text style={s.statusSubtitle}>
                Complete all steps to get verified
              </Text>
            </View>

            <View
              style={[
                s.reviewBadge,
                status === 'rejected' && { backgroundColor: 'rgba(239, 68, 68, 0.12)' },
                status === 'approved' && { backgroundColor: 'rgba(34, 197, 94, 0.15)' },
              ]}
            >
              <Text
                style={[
                  s.reviewBadgeText,
                  status === 'rejected' && { color: '#DC2626' },
                  status === 'approved' && { color: '#16A34A' },
                ]}
              >
                {status === 'rejected' ? 'Needs changes' : status === 'approved' ? 'Verified' : 'In Review'}
              </Text>
            </View>
          </View>

          <View style={s.statusProgressWrap}>
            <View style={s.statusProgressTrack}>
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  s.statusProgressFill,
                  {
                    width: `${overallProgress}%`,
                  },
                ]}
              />
            </View>
          </View>

          <View style={s.statusProgressLabels}>
            <Text style={s.statusProgressLabel}>
              Overall Progress
            </Text>

            <Text style={s.statusProgressValue}>
              {overallProgress}%
            </Text>
          </View>
        </View>

        {uploadedDocs.length > 0 ? (
          <View style={s.uploadedCard}>
            <Text style={s.uploadedHeading}>Documents on file</Text>
            {uploadedDocs.map((d) => (
              <View key={d.id} style={s.uploadedRow}>
                <Ionicons name="document-text-outline" size={14} color="#6B7FA3" />
                <Text style={s.documentText}>{d.label}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* ── Property Verification ─────────────────────────── */}
        <View style={s.propertyCard}>
          <View style={s.propertyHeader}>
            <View style={s.propertyHeaderLeft}>
              <View style={s.propertyIconWrap}>
                <Ionicons
                  name="home-outline"
                  size={18}
                  color="#163B73"
                />
              </View>

              <View>
                <Text style={s.propertyTitle}>
                  Property Verification
                </Text>

                <Text style={s.propertySubtitle}>
                  {completedDocuments}/{documents.length} completed
                </Text>
              </View>
            </View>

            <View style={s.propertyProgressRight}>
              <View style={s.smallProgressTrack}>
                <LinearGradient
                  colors={['#163B73', '#275DAD']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    s.smallProgressFill,
                    {
                      width: `${documentProgress * 100}%`,
                    },
                  ]}
                />
              </View>

              <Ionicons
                name="chevron-forward"
                size={16}
                color="#6B7FA3"
              />
            </View>
          </View>

          <View style={s.documentsArea}>
            {documents.map((doc, index) => (
              <View
                key={doc.id}
                style={[
                  s.documentRow,
                  index > 0 && s.documentRowSpacing,
                ]}
              >
                <View style={s.documentLeft}>
                  <Ionicons
                    name={
                      doc.isUploaded
                        ? 'checkmark-circle-outline'
                        : 'alert-circle-outline'
                    }
                    size={16}
                    color={
                      doc.isUploaded
                        ? '#22C55E'
                        : '#F59E0B'
                    }
                  />

                  <Text style={s.documentText}>
                    {doc.label}
                  </Text>
                </View>

                {doc.isUploaded ? (
                  <View style={s.uploadedButton}>
                    <Ionicons
                      name="checkmark"
                      size={11}
                      color="#FFFFFF"
                    />

                    <Text style={s.uploadButtonText}>
                      Done
                    </Text>
                  </View>
                ) : (
                  <Pressable
                    onPress={() => handleUpload(doc.id)}
                    style={s.uploadButton}
                  >
                    <Ionicons
                      name="cloud-upload-outline"
                      size={11}
                      color="#FFFFFF"
                    />

                    <Text style={s.uploadButtonText}>
                      Upload
                    </Text>
                  </Pressable>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* ── Verification Timeline ─────────────────────────── */}
        <View style={s.timelineOuter}>
          <View style={s.timelineCard}>
            <Text style={s.timelineHeading}>
              Verification Timeline
            </Text>

            <View style={s.timelineList}>
              {steps.map((step, index) => {
                const isCompleted =
                  step.status === 'completed';

                const isProgress =
                  step.status === 'in_progress';

                const isLocked =
                  step.status === 'locked';

                const isLast =
                  index === steps.length - 1;

                return (
                  <View
                    key={step.id}
                    style={[
                      s.timelineItem,
                      isLast && s.timelineItemLast,
                    ]}
                  >
                    {/* Timeline marker */}
                    <View
                      style={[
                        s.timelineMarkerColumn,
                        isLast &&
                          s.timelineMarkerColumnLast,
                      ]}
                    >
                      {isCompleted ? (
                        <View
                          style={[
                            s.timelineCircle,
                            s.timelineCircleComplete,
                          ]}
                        >
                          <Ionicons
                            name="checkmark"
                            size={14}
                            color="#FFFFFF"
                          />
                        </View>
                      ) : isProgress ? (
                        <View
                          style={[
                            s.timelineCircle,
                            s.timelineCircleProgress,
                          ]}
                        >
                          <Ionicons
                            name="time-outline"
                            size={14}
                            color="#FFFFFF"
                          />
                        </View>
                      ) : (
                        <View
                          style={[
                            s.timelineCircle,
                            s.timelineCirclePending,
                          ]}
                        >
                          <View style={s.pendingDot} />
                        </View>
                      )}

                      {!isLast && (
                        <View
                          style={[
                            s.timelineConnector,
                            isCompleted
                              ? s.timelineConnectorComplete
                              : s.timelineConnectorPending,
                          ]}
                        />
                      )}
                    </View>

                    {/* Timeline text */}
                    <View style={s.timelineContent}>
                      <Text
                        style={[
                          s.timelineLabel,
                          isProgress &&
                            s.timelineLabelProgress,
                          isLocked &&
                            s.timelineLabelPending,
                        ]}
                      >
                        {step.label}
                      </Text>

                      <Text style={s.timelineSubtext}>
                        {step.date
                          ? step.date
                          : isProgress
                            ? 'In Progress'
                            : 'Pending'}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* ── Submit Verification ───────────────────────────── */}
        <Pressable
          onPress={handleSubmitVerification}
          style={s.submitButtonWrap}
        >
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={s.submitButton}
          >
            <Text style={s.submitButtonText}>
              {status === 'rejected' ? 'Resubmit for Review' : 'Submit Verification'}
            </Text>
          </LinearGradient>
        </Pressable>

        {status && status !== 'approved' ? (
          <Pressable onPress={() => void logout()} style={s.signOut}>
            <Text style={s.signOutText}>Sign out</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </ScreenWrapper>
  );
}

const s = StyleSheet.create({
  rejectCard: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderRadius: 16,
  },
  pendingCard: {
    backgroundColor: '#FFFBEB',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  rejectHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rejectTitle: { fontFamily: 'Inter_700Bold', fontSize: 14, color: '#B91C1C' },
  rejectReason: {
    marginTop: 8,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 19,
    color: '#7F1D1D',
  },
  rejectHint: {
    marginTop: 8,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#6B7FA3',
  },
  uploadedCard: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    gap: 8,
  },
  uploadedHeading: { fontFamily: 'Inter_700Bold', fontSize: 14, color: '#1A2A3A' },
  uploadedRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  signOut: { marginTop: 16, alignItems: 'center', padding: 8 },
  signOutText: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: '#6B7FA3' },

  // ── Header ───────────────────────────────────────────────────
  header: {
    minHeight: 100,
    paddingTop: 16,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',

  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  backButton: {
    width: 36,
    height: 36,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#F8FAFD',

    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,
  },

  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    lineHeight: 28,
    color: '#1A2A3A',
  },

  // ── Scroll content ─────────────────────────────────────────
  scroll: {
    flex: 1,
  
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 112,
  },

  // ── Status Card ─────────────────────────────────────────────
  statusCard: {
    width: '100%',
    height: 132.33,

    padding: 20,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,

    elevation: 4,
  },

  statusHeader: {
    height: 42,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#1A2A3A',
  },

  statusSubtitle: {
    marginTop: 2,

    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  reviewBadge: {
    height: 20,

    paddingHorizontal: 8,
    paddingVertical: 2,

    justifyContent: 'center',

    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderRadius: 999,
  },

  reviewBadgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#D97706',
  },

  statusProgressWrap: {
    marginTop: 12,
  },

  statusProgressTrack: {
    width: '100%',
    height: 12,

    backgroundColor: '#EEF3FA',
    borderRadius: 999,
    overflow: 'hidden',
  },

  statusProgressFill: {
    height: 12,
    borderRadius: 999,
  },

  statusProgressLabels: {
    marginTop: 8,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusProgressLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  statusProgressValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },

  // ── Property Verification ──────────────────────────────────
  propertyCard: {
    width: '100%',
    height: 263.32,

    marginTop: 16,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,

    overflow: 'hidden',

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,

    elevation: 4,
  },

  propertyHeader: {
    height: 72,

    padding: 16,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  propertyHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  propertyIconWrap: {
    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: 'rgba(22, 59, 115, 0.07)',
    borderRadius: 20,
  },

  propertyTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  propertySubtitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  propertyProgressRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  smallProgressTrack: {
    width: 56,
    height: 8,

    backgroundColor: '#EEF3FA',
    borderRadius: 999,
    overflow: 'hidden',
  },

  smallProgressFill: {
    height: 8,
    borderRadius: 999,
  },

  documentsArea: {
    height: 189.17,

    paddingHorizontal: 16,
    paddingBottom: 16,

    borderTopWidth: 1,
    borderTopColor: 'rgba(22, 59, 115, 0.1)',
  },

  documentRow: {
    width: '100%',
    height: 52,

    padding: 12,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    backgroundColor: '#F8FAFD',
    borderRadius: 20,
  },

  documentRowSpacing: {
    marginTop: 8,
  },

  documentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  documentText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  uploadButton: {
    height: 28,

    paddingHorizontal: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,

    backgroundColor: '#163B73',
    borderRadius: 16,
  },

  uploadedButton: {
    height: 28,

    paddingHorizontal: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,

    backgroundColor: '#22C55E',
    borderRadius: 16,
  },

  uploadButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
  },

  // ── Timeline ────────────────────────────────────────────────
  timelineOuter: {
    width: '100%',
    marginTop: 16,
    marginBottom: 16,
  },

  timelineCard: {
    width: '100%',
    height: 362.2,

    padding: 16,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,

    elevation: 4,
  },

  timelineHeading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  timelineList: {
    marginTop: 16,
  },

  timelineItem: {
    width: '100%',
    height: 60,

    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },

  timelineItemLast: {
    height: 52,
  },

  timelineMarkerColumn: {
    width: 32,
    height: 60,

    alignItems: 'center',
  },

  timelineMarkerColumnLast: {
    height: 52,
  },

  timelineCircle: {
    width: 32,
    height: 32,

    borderRadius: 16,

    alignItems: 'center',
    justifyContent: 'center',
  },

  timelineCircleComplete: {
    backgroundColor: '#22C55E',
  },

  timelineCircleProgress: {
    backgroundColor: '#163B73',
  },

  timelineCirclePending: {
    backgroundColor: '#EEF3FA',
  },

  pendingDot: {
    width: 12,
    height: 12,

    borderRadius: 6,

    backgroundColor: '#C5D0E4',
  },

  timelineConnector: {
    width: 2,
    height: 20,

    marginTop: 4,
  },

  timelineConnectorComplete: {
    backgroundColor: '#22C55E',
  },

  timelineConnectorPending: {
    backgroundColor: '#EEF3FA',
  },

  timelineContent: {
    paddingBottom: 16,
  },

  timelineLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  timelineLabelProgress: {
    color: '#163B73',
  },

  timelineLabelPending: {
    color: '#6B7FA3',
  },

  timelineSubtext: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  // ── Submit button ───────────────────────────────────────────
  submitButtonWrap: {
    width: '100%',
    height: 44,

    borderRadius: 20,
    overflow: 'hidden',

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,

    elevation: 5,
  },

  submitButton: {
    width: '100%',
    height: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 20,
  },

  submitButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    textAlign: 'center',
  },
});