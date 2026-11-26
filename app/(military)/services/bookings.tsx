import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetMyServiceBookingsQuery,
  useCancelServiceBookingMutation,
  useConfirmServiceCompleteMutation,
  type CustomerBooking,
} from '@/features/marketplace/services/marketplaceApi';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useToast } from '@/shared/hooks/useToast';
import { ROUTES } from '@/constants/routes';

const fmtMoney = (n: number) => `$${n.toFixed(2)}`;
const fmtDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : null;

function statusOf(b: CustomerBooking): { label: string; color: string; bg: string } {
  if (b.paymentStatus === 'disputed') return { label: 'Disputed', color: '#B45309', bg: '#FEF3C7' };
  if (b.status === 'refunded') return { label: 'Refunded', color: '#475569', bg: '#F1F5F9' };
  if (b.status === 'cancelled') return { label: 'Cancelled', color: '#475569', bg: '#F1F5F9' };
  if (b.status === 'pending') return { label: 'Awaiting payment', color: '#B45309', bg: '#FEF3C7' };
  if (b.releasedAt) return { label: 'Completed', color: '#047857', bg: '#D1FAE5' };
  if (b.status === 'completed') return { label: 'Done – please confirm', color: '#1D4ED8', bg: '#DBEAFE' };
  return { label: 'Confirmed', color: '#047857', bg: '#D1FAE5' };
}

function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'message' in err) {
    const m = (err as { message?: unknown }).message;
    if (typeof m === 'string' && m) return m;
  }
  return fallback;
}

export default function MyServiceBookingsScreen() {
  const router = useRouter();
  const [confirmTarget, setConfirmTarget] = useState<CustomerBooking | null>(null);
  const [cancelTarget, setCancelTarget] = useState<CustomerBooking | null>(null);
  const toast = useToast();
  const { data, isLoading, isFetching, refetch } = useGetMyServiceBookingsQuery();
  const [cancelBooking, { isLoading: cancelling }] = useCancelServiceBookingMutation();
  const [confirmComplete, { isLoading: confirming }] = useConfirmServiceCompleteMutation();
  const [openConversation] = useGetOrCreateConversationMutation();

  // Checkouts that were abandoned and expired are just noise.
  const bookings = (data ?? []).filter((b) => !(b.status === 'cancelled' && !b.paidAt));

  async function message(b: CustomerBooking) {
    if (!b.provider?.userId) return;
    try {
      const c = await openConversation({ participantIds: [b.provider.userId] }).unwrap();
      router.push(ROUTES.MILITARY.CHAT(c.id) as never);
    } catch (err) {
      toast.error('Could not open chat', errorMessage(err, 'Please try again.'));
    }
  }

  async function doCancel() {
    const b = cancelTarget;
    if (!b) return;
    const paid = b.status === 'confirmed';
    try {
      await cancelBooking({ id: b.id }).unwrap();
      toast.success(paid ? 'Booking cancelled, refund on its way' : 'Booking cancelled');
    } catch (err) {
      toast.error('Could not cancel', errorMessage(err, 'Please try again.'));
    } finally {
      setCancelTarget(null);
    }
  }

  async function doConfirm() {
    const b = confirmTarget;
    if (!b) return;
    try {
      await confirmComplete(b.id).unwrap();
      toast.success('Thanks for confirming!');
    } catch (err) {
      toast.error('Could not confirm', errorMessage(err, 'Please try again.'));
    } finally {
      setConfirmTarget(null);
    }
  }


  return (
    <ScreenWrapper safeTop safeBottom contentPadding={16}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </Pressable>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color="#1E3A8A" />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 40, gap: 12 }}
          refreshControl={<RefreshControl refreshing={isFetching} onRefresh={refetch} />}
        >
          {bookings.length === 0 && (
            <View style={styles.empty}>
              <Ionicons name="receipt-outline" size={40} color="#94A3B8" />
              <Text style={styles.emptyTitle}>No bookings yet</Text>
              <Text style={styles.emptySub}>Services you book in the marketplace show up here.</Text>
            </View>
          )}

          {bookings.map((b) => {
            const s = statusOf(b);
            const date = fmtDate(b.scheduledDate);
            return (
              <View key={b.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {b.listing?.title ?? 'Service'}
                  </Text>
                  <View style={[styles.badge, { backgroundColor: s.bg }]}>
                    <Text style={[styles.badgeText, { color: s.color }]}>{s.label}</Text>
                  </View>
                </View>
                <Text style={styles.meta}>
                  {b.provider?.businessName}
                  {date ? ` · ${date}` : ''}
                  {b.quantity > 1 ? ` · ${b.quantity} hours` : ''}
                </Text>
                <Text style={styles.amount}>
                  {fmtMoney(b.totalAmount)}
                  {b.refundedAmount > 0 && (
                    <Text style={styles.refund}>  ({fmtMoney(b.refundedAmount)} refunded)</Text>
                  )}
                </Text>

                {b.status === 'completed' && !b.releasedAt && b.autoReleaseAt && (
                  <Text style={styles.hint}>
                    The provider marked this done. It will be confirmed automatically on{' '}
                    {fmtDate(b.autoReleaseAt)} unless you report a problem.
                  </Text>
                )}
                {b.status === 'confirmed' && b.freeCancelUntil && b.canCancel && (
                  <Text style={styles.hint}>
                    Free cancellation until {fmtDate(b.freeCancelUntil)}.
                  </Text>
                )}
                {!!b.cancelReason && (b.status === 'cancelled' || b.status === 'refunded') && (
                  <Text style={styles.hint}>{b.cancelReason}</Text>
                )}

                <View style={styles.actions}>
                  {b.provider && (
                    <Pressable onPress={() => message(b)} style={styles.secondaryBtn}>
                      <Ionicons name="chatbubble-ellipses-outline" size={15} color="#1E3A8A" />
                      <Text style={styles.secondaryText}>Message</Text>
                    </Pressable>
                  )}
                  {b.canConfirmComplete && b.status === 'completed' && (
                    <Pressable
                      onPress={() => setConfirmTarget(b)}
                      disabled={confirming}
                      style={styles.primaryBtn}
                    >
                      <Text style={styles.primaryText}>Confirm done</Text>
                    </Pressable>
                  )}
                  {b.canCancel && (
                    <Pressable
                      onPress={() => setCancelTarget(b)}
                      disabled={cancelling}
                      style={styles.dangerBtn}
                    >
                      <Text style={styles.dangerText}>Cancel</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}

          <Text style={styles.footer}>
            Problem with a booking? Message the provider first, or contact HouseOps support from
            Settings.
          </Text>
        </ScrollView>
      )}

      <ConfirmModal
        visible={!!confirmTarget}
        variant="default"
        icon="checkmark-circle-outline"
        title="Was the job done?"
        message={`Confirming releases your payment to ${confirmTarget?.provider?.businessName ?? 'the provider'}. Only confirm once you're happy with the service.`}
        confirmLabel="Yes, job is done"
        cancelLabel="Not yet"
        loading={confirming}
        onConfirm={doConfirm}
        onCancel={() => !confirming && setConfirmTarget(null)}
      />

      <ConfirmModal
        visible={!!cancelTarget}
        variant="danger"
        icon="close-circle-outline"
        title="Cancel this booking?"
        message={
          cancelTarget?.status === 'confirmed'
            ? `You'll get a full refund of ${fmtMoney(cancelTarget.refundable)} to your card.`
            : 'This booking has not been paid yet.'
        }
        confirmLabel="Cancel booking"
        cancelLabel="Keep booking"
        loading={cancelling}
        onConfirm={doCancel}
        onCancel={() => !cancelling && setCancelTarget(null)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16, marginTop: 6 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  empty: { alignItems: 'center', paddingVertical: 48, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  cardTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: '#0F172A' },
  badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  meta: { fontSize: 13, color: '#64748B' },
  amount: { fontSize: 15, fontWeight: '800', color: '#163B73' },
  refund: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  hint: { fontSize: 12, color: '#475569', lineHeight: 17 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
  },
  secondaryText: { color: '#1E3A8A', fontWeight: '700', fontSize: 13 },
  primaryBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: '#163B73' },
  primaryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  dangerBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#FEF2F2' },
  dangerText: { color: '#B91C1C', fontWeight: '700', fontSize: 13 },
  footer: { fontSize: 12, color: '#94A3B8', textAlign: 'center', marginTop: 8 },
});
