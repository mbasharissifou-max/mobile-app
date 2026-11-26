import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetMyBookingsQuery,
  useCompleteBookingMutation,
  useDeclineBookingMutation,
  type ProviderBooking,
} from '@/features/service-provider/services/serviceProviderApi';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import { useToast } from '@/shared/hooks/useToast';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { ROUTES } from '@/constants/routes';
import ServiceListingCardSkeleton from '@/features/service-provider/components/ServiceListingCard.skeleton';

const fmtDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

type Badge = 'confirmed' | 'completed' | 'pending';

function statusOf(b: ProviderBooking): { label: string; color: string; badge: Badge } {
  if (b.paymentStatus === 'disputed') return { label: 'DISPUTED', color: '#D97706', badge: 'pending' };
  if (b.status === 'refunded') return { label: 'REFUNDED', color: '#64748B', badge: 'pending' };
  if (b.status === 'cancelled') return { label: 'CANCELLED', color: '#64748B', badge: 'pending' };
  if (b.releasedAt) return { label: 'PAID OUT', color: '#2563EB', badge: 'completed' };
  if (b.status === 'completed') return { label: 'DONE', color: '#2563EB', badge: 'completed' };
  return { label: 'CONFIRMED', color: '#059669', badge: 'confirmed' };
}

function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'message' in err) {
    const m = (err as { message?: unknown }).message;
    if (typeof m === 'string' && m) return m;
  }
  return fallback;
}

export default function ProviderBookingsScreen() {
  const toast = useToast();
  const { data: bookings = [], isLoading, refetch } = useGetMyBookingsQuery();
  const [completeBooking] = useCompleteBookingMutation();
  const [declineBooking] = useDeclineBookingMutation();
  const [openConversation] = useGetOrCreateConversationMutation();
  const [toDecline, setToDecline] = useState<ProviderBooking | null>(null);
  const [toComplete, setToComplete] = useState<ProviderBooking | null>(null);

  async function handleComplete(b: ProviderBooking) {
    try {
      await completeBooking(b.id).unwrap();
      toast.success('Marked as done', 'The family has been asked to confirm. Payout follows.');
    } catch (err) {
      toast.error('Could not update', errorMessage(err, 'Please try again.'));
    }
  }

  async function handleDecline(b: ProviderBooking) {
    try {
      await declineBooking({ id: b.id }).unwrap();
      toast.success('Booking declined', 'The family has been refunded in full.');
    } catch (err) {
      toast.error('Could not decline', errorMessage(err, 'Please try again.'));
    }
  }

  async function handleMessage(b: ProviderBooking) {
    if (!b.customer?.id) return;
    try {
      const c = await openConversation({ participantIds: [b.customer.id] }).unwrap();
      router.push(ROUTES.SERVICE_PROVIDER.CHAT(c.id) as never);
    } catch (err) {
      toast.error('Could not open chat', errorMessage(err, 'Please try again.'));
    }
  }

  return (
    <ScreenWrapper scrollable onRefresh={refetch} contentPadding={16} safeTop safeBottom={false}>
      <View style={[styles.container, { paddingBottom: 100 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Orders &amp; Bookings</Text>
          <Text style={styles.subtitle}>
            Paid bookings from military families. Mark a job done when it is finished to get paid.
          </Text>
        </View>

        {isLoading ? (
          <View style={{ gap: 4, marginTop: 4 }}>
            <ServiceListingCardSkeleton />
            <ServiceListingCardSkeleton />
          </View>
        ) : bookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="calendar-outline" size={36} color="#94A3B8" />
            </View>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptySub}>
              When military families book and pay for your services, they appear here.
            </Text>
          </View>
        ) : (
          bookings.map((b) => {
            const s = statusOf(b);
            return (
              <View key={b.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.listingTitle}>{b.listing?.title || 'Service Order'}</Text>
                    <Text style={styles.customerName}>
                      Customer: {b.customer?.name || 'Military family'}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      s.badge === 'confirmed'
                        ? styles.badgeConfirmed
                        : s.badge === 'completed'
                          ? styles.badgeCompleted
                          : styles.badgePending,
                    ]}
                  >
                    <Text style={[styles.statusText, { color: s.color }]}>{s.label}</Text>
                  </View>
                </View>

                <View style={styles.infoGrid}>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Date:</Text>
                    <Text style={styles.infoVal}>{fmtDate(b.scheduledDate) || 'Not specified'}</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Phone:</Text>
                    <Text style={styles.infoVal}>{b.contactPhone || 'N/A'}</Text>
                  </View>
                  {b.quantity > 1 && (
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Hours:</Text>
                      <Text style={styles.infoVal}>{b.quantity}</Text>
                    </View>
                  )}
                </View>

                {b.customerAddress ? (
                  <View style={styles.addressBox}>
                    <Ionicons name="location-outline" size={14} color="#64748B" />
                    <Text style={styles.addressText} numberOfLines={2}>
                      {b.customerAddress}
                    </Text>
                  </View>
                ) : null}

                {b.notes ? (
                  <View style={styles.notesBox}>
                    <Text style={styles.notesLabel}>Notes / Instructions:</Text>
                    <Text style={styles.notesText}>{b.notes}</Text>
                  </View>
                ) : null}

                <View style={styles.payoutCard}>
                  <View style={styles.payoutRow}>
                    <Text style={styles.payoutLabel}>Customer paid:</Text>
                    <Text style={styles.payoutVal}>${b.totalAmount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.payoutRow}>
                    <Text style={styles.payoutLabel}>HouseOps commission ({b.commissionRate}%):</Text>
                    <Text style={[styles.payoutVal, { color: '#DC2626' }]}>
                      -${b.platformFee.toFixed(2)}
                    </Text>
                  </View>
                  {b.refundedAmount > 0 && (
                    <View style={styles.payoutRow}>
                      <Text style={styles.payoutLabel}>Refunded to customer:</Text>
                      <Text style={[styles.payoutVal, { color: '#DC2626' }]}>
                        -${b.refundedAmount.toFixed(2)}
                      </Text>
                    </View>
                  )}
                  <View style={styles.payoutDivider} />
                  <View style={styles.payoutRow}>
                    <Text style={styles.payoutNetLabel}>
                      {b.releasedAt ? 'Paid to you:' : 'You will receive:'}
                    </Text>
                    <Text style={styles.payoutNetVal}>${b.providerAmount.toFixed(2)}</Text>
                  </View>
                  {b.status === 'completed' && !b.releasedAt && b.autoReleaseAt && (
                    <Text style={[styles.payoutLabel, { marginTop: 6 }]}>
                      Paid when the family confirms, or automatically on {fmtDate(b.autoReleaseAt)}.
                    </Text>
                  )}
                </View>

                <View style={styles.btnRow}>
                  {b.customer && (
                    <Pressable onPress={() => handleMessage(b)} style={[styles.btn, styles.btnCancel]}>
                      <Ionicons name="chatbubble-ellipses-outline" size={16} color="#163B73" />
                      <Text style={styles.btnCancelText}>Message</Text>
                    </Pressable>
                  )}
                  {b.canComplete && (
                    <Pressable onPress={() => setToComplete(b)} style={[styles.btn, styles.btnComplete]}>
                      <Ionicons name="checkmark-done" size={16} color="#FFFFFF" />
                      <Text style={styles.btnText}>Mark Done</Text>
                    </Pressable>
                  )}
                  {b.canDecline && (
                    <Pressable onPress={() => setToDecline(b)} style={[styles.btn, styles.btnCancel]}>
                      <Text style={styles.btnCancelText}>Decline</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })
        )}
      </View>

      <ConfirmModal
        visible={!!toComplete}
        title="Mark this job done?"
        message="Only mark it done once the work is finished. The family is asked to confirm, and you are paid after that."
        confirmLabel="Mark Done"
        cancelLabel="Not yet"
        icon="checkmark-done-outline"
        variant="default"
        onConfirm={() => {
          if (toComplete) void handleComplete(toComplete);
          setToComplete(null);
        }}
        onCancel={() => setToComplete(null)}
      />

      <ConfirmModal
        visible={!!toDecline}
        title="Decline this booking?"
        message="The family will be refunded in full and notified."
        confirmLabel="Decline & Refund"
        cancelLabel="Keep Booking"
        icon="close-circle-outline"
        variant="danger"
        onConfirm={() => {
          if (toDecline) void handleDecline(toDecline);
          setToDecline(null);
        }}
        onCancel={() => setToDecline(null)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 12,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  customerName: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeConfirmed: {
    backgroundColor: '#ECFDF5',
  },
  badgeCompleted: {
    backgroundColor: '#EFF6FF',
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
  },
  infoVal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 2,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 8,
    marginTop: 6,
  },
  addressText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
  },
  notesBox: {
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 8,
    marginTop: 6,
  },
  notesLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  notesText: {
    fontSize: 12,
    color: '#334155',
    marginTop: 2,
  },
  payoutCard: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  payoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 2,
  },
  payoutLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  payoutVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  payoutDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 6,
  },
  payoutNetLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  payoutNetVal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#059669',
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 4,
  },
  btnConfirm: {
    backgroundColor: '#059669',
  },
  btnComplete: {
    backgroundColor: '#163B73',
  },
  btnCancel: {
    flex: 0.5,
    backgroundColor: '#FEE2E2',
  },
  btnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  btnCancelText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
  },
});
