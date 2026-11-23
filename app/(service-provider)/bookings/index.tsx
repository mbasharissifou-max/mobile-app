import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetMyBookingsQuery,
  useUpdateBookingStatusMutation,
  type ServiceBooking,
} from '@/features/service-provider/services/serviceProviderApi';
import { useToast } from '@/shared/hooks/useToast';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import ServiceListingCardSkeleton from '@/features/service-provider/components/ServiceListingCard.skeleton';

export default function ProviderBookingsScreen() {
  const toast = useToast();
  const { data: bookings = [], isLoading, refetch } = useGetMyBookingsQuery();
  const [updateStatus] = useUpdateBookingStatusMutation();
  const [bookingToCancel, setBookingToCancel] = useState<ServiceBooking | null>(null);

  async function handleSetStatus(item: ServiceBooking, newStatus: string) {
    try {
      await updateStatus({ id: item.id, status: newStatus }).unwrap();
      toast.success('Updated', `Order marked as ${newStatus}.`);
    } catch {
      toast.error('Error', 'Could not update status.');
    }
  }

  return (
    <ScreenWrapper
      scrollable
      onRefresh={refetch}
      contentPadding={16}
      safeTop
      safeBottom={false}
    >
      <View style={[styles.container, { paddingBottom: 100 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Orders &amp; Bookings</Text>
          <Text style={styles.subtitle}>
            Manage service requests from military families and track payouts.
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
            <Text style={styles.emptyTitle}>No service orders yet</Text>
            <Text style={styles.emptySub}>
              When military families book and pay for your services, their orders and scheduled dates will appear here.
            </Text>
          </View>
        ) : (
          bookings.map((b) => (
            <View key={b.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.listingTitle}>{b.listing?.title || 'Service Order'}</Text>
                  <Text style={styles.customerName}>
                    Customer: {b.customer?.name || 'Military Family Member'}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    b.status === 'confirmed'
                      ? styles.badgeConfirmed
                      : b.status === 'completed'
                      ? styles.badgeCompleted
                      : styles.badgePending,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      b.status === 'confirmed'
                        ? { color: '#059669' }
                        : b.status === 'completed'
                        ? { color: '#2563EB' }
                        : { color: '#D97706' },
                    ]}
                  >
                    {b.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Scheduled Date:</Text>
                  <Text style={styles.infoVal}>{b.scheduledDate || 'Not specified'}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Phone:</Text>
                  <Text style={styles.infoVal}>{b.contactPhone || 'N/A'}</Text>
                </View>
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

              {/* Financial Breakdown */}
              <View style={styles.payoutCard}>
                <View style={styles.payoutRow}>
                  <Text style={styles.payoutLabel}>Total Customer Charged:</Text>
                  <Text style={styles.payoutVal}>${Number(b.totalAmount).toFixed(2)}</Text>
                </View>
                <View style={styles.payoutRow}>
                  <Text style={styles.payoutLabel}>
                    Platform Commission ({Number(b.commissionRate)}%):
                  </Text>
                  <Text style={[styles.payoutVal, { color: '#DC2626' }]}>
                    -${Number(b.platformFee).toFixed(2)}
                  </Text>
                </View>
                <View style={styles.payoutDivider} />
                <View style={styles.payoutRow}>
                  <Text style={styles.payoutNetLabel}>Your Net Payout:</Text>
                  <Text style={styles.payoutNetVal}>
                    ${Number(b.providerNetPayout).toFixed(2)}
                  </Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.btnRow}>
                {b.status === 'pending' && (
                  <Pressable
                    onPress={() => handleSetStatus(b, 'confirmed')}
                    style={[styles.btn, styles.btnConfirm]}
                  >
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    <Text style={styles.btnText}>Accept Booking</Text>
                  </Pressable>
                )}

                {b.status === 'confirmed' && (
                  <Pressable
                    onPress={() => handleSetStatus(b, 'completed')}
                    style={[styles.btn, styles.btnComplete]}
                  >
                    <Ionicons name="checkmark-done" size={16} color="#FFFFFF" />
                    <Text style={styles.btnText}>Mark Completed</Text>
                  </Pressable>
                )}

                {b.status !== 'cancelled' && b.status !== 'completed' && (
                  <Pressable
                    onPress={() => setBookingToCancel(b)}
                    style={[styles.btn, styles.btnCancel]}
                  >
                    <Text style={styles.btnCancelText}>Cancel</Text>
                  </Pressable>
                )}
              </View>
            </View>
          ))
        )}
      </View>

      <ConfirmModal
        visible={!!bookingToCancel}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? The customer will be notified."
        confirmLabel="Cancel Booking"
        cancelLabel="Keep Booking"
        icon="close-circle-outline"
        variant="danger"
        onConfirm={() => {
          if (!bookingToCancel) return;
          handleSetStatus(bookingToCancel, 'cancelled');
          setBookingToCancel(null);
        }}
        onCancel={() => setBookingToCancel(null)}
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
