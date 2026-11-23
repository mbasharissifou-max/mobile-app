import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetMyBookingsQuery,
  useUpdateBookingStatusMutation,
  type ServiceBooking,
} from '@/features/service-provider/services/serviceProviderApi';
import { useToast } from '@/shared/hooks/useToast';

export default function ProviderBookingsScreen() {
  const toast = useToast();
  const { data: bookings = [], isLoading, refetch } = useGetMyBookingsQuery();
  const [updateStatus] = useUpdateBookingStatusMutation();

  async function handleSetStatus(item: ServiceBooking, newStatus: string) {
    try {
      await updateStatus({ id: item.id, status: newStatus }).unwrap();
      toast.success('Updated', `Order marked as ${newStatus}.`);
    } catch {
      toast.error('Error', 'Could not update status.');
    }
  }

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Orders &amp; Bookings</Text>
          <Text style={styles.subtitle}>
            Manage service requests from military families and track payouts.
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#1E3A8A" />
          </View>
        ) : bookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={40} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No service orders yet</Text>
            <Text style={styles.emptySub}>
              When military families book and pay for your services, they will appear here.
            </Text>
          </View>
        ) : (
          bookings.map((b) => (
            <View key={b.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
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
                  <Text style={styles.statusBadgeText}>{b.status}</Text>
                </View>
              </View>

              <View style={styles.detailsBox}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Scheduled Date:</Text>
                  <Text style={styles.detailValue}>
                    {b.scheduledDate
                      ? new Date(b.scheduledDate).toLocaleDateString()
                      : 'To be scheduled'}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Contact Phone:</Text>
                  <Text style={styles.detailValue}>{b.contactPhone || b.customer?.phone || 'N/A'}</Text>
                </View>
                {b.customerAddress && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Location:</Text>
                    <Text style={styles.detailValue}>{b.customerAddress}</Text>
                  </View>
                )}
                {b.notes && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Customer Note:</Text>
                    <Text style={styles.detailValue}>{b.notes}</Text>
                  </View>
                )}
              </View>

              {/* Financial split breakdown */}
              <View style={styles.financeBox}>
                <View style={styles.financeRow}>
                  <Text style={styles.financeLabel}>Total Charged:</Text>
                  <Text style={styles.financeVal}>${Number(b.totalAmount).toFixed(2)}</Text>
                </View>
                <View style={styles.financeRow}>
                  <Text style={styles.financeLabel}>
                    Platform Commission ({b.commissionRate}%):
                  </Text>
                  <Text style={[styles.financeVal, { color: '#DC2626' }]}>
                    -${Number(b.platformFee).toFixed(2)}
                  </Text>
                </View>
                <View style={[styles.financeRow, styles.financeTotalRow]}>
                  <Text style={styles.financeTotalLabel}>Your Payout (Net):</Text>
                  <Text style={styles.financeTotalVal}>${Number(b.providerAmount).toFixed(2)}</Text>
                </View>
              </View>

              {/* Status Actions */}
              <View style={styles.actionsRow}>
                {b.status === 'pending' && (
                  <Pressable
                    onPress={() => handleSetStatus(b, 'confirmed')}
                    style={[styles.btn, styles.btnConfirm]}
                  >
                    <Text style={styles.btnText}>Accept &amp; Confirm</Text>
                  </Pressable>
                )}
                {b.status === 'confirmed' && (
                  <Pressable
                    onPress={() => handleSetStatus(b, 'completed')}
                    style={[styles.btn, styles.btnComplete]}
                  >
                    <Text style={styles.btnText}>Mark Completed</Text>
                  </Pressable>
                )}
                {b.status !== 'completed' && b.status !== 'cancelled' && (
                  <Pressable
                    onPress={() => handleSetStatus(b, 'cancelled')}
                    style={[styles.btn, styles.btnCancel]}
                  >
                    <Text style={[styles.btnText, { color: '#64748B' }]}>Cancel</Text>
                  </Pressable>
                )}
              </View>
            </View>
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100,
  },
  center: {
    paddingVertical: 50,
    alignItems: 'center',
  },
  header: {
    marginBottom: 20,
    marginTop: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  listingTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  customerName: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  badgeConfirmed: {
    backgroundColor: '#DBEAFE',
  },
  badgeCompleted: {
    backgroundColor: '#D1FAE5',
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#1E293B',
  },
  detailsBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  detailValue: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E293B',
    maxWidth: '60%',
    textAlign: 'right',
  },
  financeBox: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 8,
    marginBottom: 12,
    gap: 3,
  },
  financeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  financeLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  financeVal: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E293B',
  },
  financeTotalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 4,
    marginTop: 2,
  },
  financeTotalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  financeTotalVal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#059669',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnConfirm: {
    backgroundColor: '#1E3A8A',
  },
  btnComplete: {
    backgroundColor: '#059669',
  },
  btnCancel: {
    backgroundColor: '#F1F5F9',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
