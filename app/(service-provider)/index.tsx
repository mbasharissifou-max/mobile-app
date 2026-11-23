import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetProviderProfileQuery,
  useGetMyListingsQuery,
  useGetMyBookingsQuery,
} from '@/features/service-provider/services/serviceProviderApi';
import { ROUTES } from '@/constants/routes';

export default function ServiceProviderHomeScreen() {
  const router = useRouter();
  const { data: profile, isLoading: loadingProfile } = useGetProviderProfileQuery();
  const { data: listings = [] } = useGetMyListingsQuery();
  const { data: bookings = [] } = useGetMyBookingsQuery();

  if (loadingProfile) {
    return (
      <ScreenWrapper safeTop safeBottom>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1E3A8A" />
        </View>
      </ScreenWrapper>
    );
  }

  const activeListingsCount = listings.filter((l) => l.isActive).length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending');

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom={false}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.businessName}>
              {profile?.businessName || 'Service Provider'}
            </Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Ionicons
              name={profile?.isVerified ? 'shield-checkmark' : 'shield-outline'}
              size={14}
              color={profile?.isVerified ? '#059669' : '#D97706'}
            />
            <Text
              style={[
                styles.verifiedText,
                { color: profile?.isVerified ? '#059669' : '#D97706' },
              ]}
            >
              {profile?.isVerified ? 'Verified' : 'Pending'}
            </Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Earnings</Text>
            <Text style={styles.statNumber}>
              ${Number(profile?.totalEarnings || 0).toLocaleString()}
            </Text>
            <Text style={styles.statSub}>Via Stripe Connect</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Active Listings</Text>
            <Text style={styles.statNumber}>{activeListingsCount}</Text>
            <Text style={styles.statSub}>{listings.length} Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Orders</Text>
            <Text style={styles.statNumber}>{profile?.totalOrders || bookings.length}</Text>
            <Text style={styles.statSub}>{pendingBookings.length} Pending</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Rating</Text>
            <Text style={styles.statNumber}>
              ★ {Number(profile?.rating || 5.0).toFixed(1)}
            </Text>
            <Text style={styles.statSub}>{profile?.reviewCount || 0} Reviews</Text>
          </View>
        </View>

        {/* Action Button */}
        <Pressable
          onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
          style={styles.actionBtn}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.actionBtnText}>Publish New Service Listing</Text>
        </Pressable>

        {/* Recent Orders Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recent Booking Inquiries</Text>
            <Pressable onPress={() => router.push(ROUTES.SERVICE_PROVIDER.BOOKINGS as any)}>
              <Text style={styles.seeAllText}>See all ({bookings.length})</Text>
            </Pressable>
          </View>

          {bookings.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="calendar-outline" size={32} color="#94A3B8" />
              <Text style={styles.emptyTitle}>No bookings yet</Text>
              <Text style={styles.emptySub}>
                When military families request your services, their orders will appear here.
              </Text>
            </View>
          ) : (
            bookings.slice(0, 3).map((b) => (
              <View key={b.id} style={styles.bookingCard}>
                <View style={styles.bookingRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.bookingTitle}>{b.listing?.title || 'Service Request'}</Text>
                    <Text style={styles.bookingCustomer}>
                      Customer: {b.customer?.name || 'Military Member'}
                    </Text>
                    {b.scheduledDate && (
                      <Text style={styles.bookingDate}>
                        Date: {new Date(b.scheduledDate).toLocaleDateString()}
                      </Text>
                    )}
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.bookingAmount}>${Number(b.totalAmount).toFixed(2)}</Text>
                    <Text style={styles.bookingNet}>
                      Net: ${Number(b.providerAmount).toFixed(2)}
                    </Text>
                    <View
                      style={[
                        styles.statusTag,
                        b.status === 'confirmed'
                          ? styles.statusTagConfirmed
                          : b.status === 'completed'
                          ? styles.statusTagCompleted
                          : styles.statusTagPending,
                      ]}
                    >
                      <Text style={styles.statusTagText}>{b.status}</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop: 8,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  businessName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  statSub: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  actionBtn: {
    backgroundColor: '#1E3A8A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
    marginBottom: 24,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
  },
  emptySub: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bookingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  bookingCustomer: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  bookingDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  bookingAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  bookingNet: {
    fontSize: 11,
    color: '#059669',
    fontWeight: '600',
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginTop: 4,
  },
  statusTagPending: {
    backgroundColor: '#FEF3C7',
  },
  statusTagConfirmed: {
    backgroundColor: '#DBEAFE',
  },
  statusTagCompleted: {
    backgroundColor: '#D1FAE5',
  },
  statusTagText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#1E293B',
  },
});
