import React, { useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useGetProviderProfileQuery,
  useGetMyListingsQuery,
  useGetMyBookingsQuery,
} from '@/features/service-provider/services/serviceProviderApi';
import { ROUTES } from '@/constants/routes';

export default function ServiceProviderHomeScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const {
    data: profile,
    isLoading: loadingProfile,
    refetch: refetchProfile,
  } = useGetProviderProfileQuery();

  const {
    data: listings = [],
    refetch: refetchListings,
  } = useGetMyListingsQuery();

  const {
    data: bookings = [],
    refetch: refetchBookings,
  } = useGetMyBookingsQuery();

  const handleRefresh = useCallback(async () => {
    await Promise.allSettled([
      refetchProfile(),
      refetchListings(),
      refetchBookings(),
    ]);
  }, [refetchProfile, refetchListings, refetchBookings]);

  if (loadingProfile) {
    return (
      <ScreenWrapper safeTop safeBottom statusBarStyle="dark-content">
        <StatusBar barStyle="dark-content" backgroundColor="#F2F4F8" translucent={false} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#163B73" />
        </View>
      </ScreenWrapper>
    );
  }

  const activeListingsCount = listings.filter((l) => l.isActive).length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const recentBookings = bookings.slice(0, 3);

  const businessName = profile?.businessName || user?.name || 'Service Provider';
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const initials = businessName
    ? businessName
        .split(/\s+/)
        .map((w) => w.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'SP';

  return (
    <ScreenWrapper
      scrollable
      onRefresh={handleRefresh}
      paddingHorizontal={0}
      contentPadding={0}
      safeTop
      safeBottom={false}
      statusBarStyle="dark-content"
    >
      <StatusBar barStyle="dark-content" backgroundColor="#F2F4F8" />
      <View style={styles.container}>
        {/* =====================================================
            HEADER (Clean, no double padding)
        ===================================================== */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.PROFILE as any)}
              style={styles.avatarButton}
            >
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            </Pressable>

            <View style={styles.headerTextCol}>
              <Text style={styles.greetingText}>{timeGreeting},</Text>
              <Text style={styles.businessTitle} numberOfLines={1}>
                {businessName}
              </Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View
              style={[
                styles.badgePill,
                profile?.isVerified ? styles.badgeVerified : styles.badgePending,
              ]}
            >
              <Ionicons
                name={profile?.isVerified ? 'shield-checkmark' : 'time-outline'}
                size={12}
                color={profile?.isVerified ? '#059669' : '#D97706'}
              />
              <Text
                style={[
                  styles.badgeText,
                  { color: profile?.isVerified ? '#059669' : '#D97706' },
                ]}
              >
                {profile?.isVerified ? 'Verified' : 'Pending'}
              </Text>
            </View>

            <Pressable
              onPress={() => router.push('/(service-provider)/notifications' as any)}
              style={styles.notifBtn}
            >
              <Ionicons name="notifications-outline" size={20} color="#163B73" />
            </Pressable>
          </View>
        </View>

        {/* =====================================================
            HERO CARD (Integrated Revenue & Fast Add Action)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <LinearGradient
            colors={['#163B73', '#2563EB']}
            start={{ x: 0.05, y: 0.05 }}
            end={{ x: 0.95, y: 0.95 }}
            style={styles.heroCard}
          >
            <View style={styles.heroTop}>
              <View>
                <Text style={styles.heroSubLabel}>TOTAL REVENUE</Text>
                <Text style={styles.heroAmount}>
                  ${Number(profile?.totalEarnings || 0).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Text>
              </View>

              <Pressable
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
                style={({ pressed }) => [styles.heroActionPill, pressed && { opacity: 0.85 }]}
              >
                <Ionicons name="add" size={16} color="#163B73" />
                <Text style={styles.heroActionPillText}>New Listing</Text>
              </Pressable>
            </View>

            {/* Inner Translucent Highlights */}
            <View style={styles.heroStatsRow}>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>{activeListingsCount}</Text>
                <Text style={styles.heroStatLabel}>Active Listings</Text>
              </View>

              <View style={styles.heroStatDivider} />

              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>
                  {profile?.totalOrders || bookings.length}
                </Text>
                <Text style={styles.heroStatLabel}>Total Orders</Text>
              </View>

              <View style={styles.heroStatDivider} />

              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>
                  ★ {Number(profile?.rating || 5.0).toFixed(1)}
                </Text>
                <Text style={styles.heroStatLabel}>Rating</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* =====================================================
            QUICK ACTIONS (Matches LandlordQuickActions)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsRow}>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
              style={({ pressed }) => [styles.quickActionCard, pressed && styles.cardPressed]}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: 'rgba(22, 59, 115, 0.08)' }]}>
                <Ionicons name="add-circle-outline" size={20} color="#163B73" />
              </View>
              <Text style={styles.quickActionTitle}>Create Listing</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.BOOKINGS as any)}
              style={({ pressed }) => [styles.quickActionCard, pressed && styles.cardPressed]}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: 'rgba(5, 150, 105, 0.08)' }]}>
                <Ionicons name="calendar-outline" size={20} color="#059669" />
              </View>
              <Text style={styles.quickActionTitle}>Orders</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.MESSAGES as any)}
              style={({ pressed }) => [styles.quickActionCard, pressed && styles.cardPressed]}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: 'rgba(8, 145, 178, 0.08)' }]}>
                <Ionicons name="chatbubbles-outline" size={20} color="#0891B2" />
              </View>
              <Text style={styles.quickActionTitle}>Client Chat</Text>
            </Pressable>
          </View>
        </View>

        {/* =====================================================
            METRICS GRID (2x2 Summary)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <View style={styles.gridRow}>
            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="pricetag-outline" size={17} color="#2563EB" />
              </View>
              <Text style={styles.cardVal}>{listings.length}</Text>
              <Text style={styles.cardLabel}>All Listings</Text>
              <Text style={styles.cardSub}>{activeListingsCount} Published</Text>
            </View>

            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="time-outline" size={17} color="#D97706" />
              </View>
              <Text style={styles.cardVal}>{pendingBookings.length}</Text>
              <Text style={styles.cardLabel}>Pending Orders</Text>
              <Text style={styles.cardSub}>Needs Action</Text>
            </View>
          </View>

          <View style={[styles.gridRow, { marginTop: 10 }]}>
            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#ECFDF5' }]}>
                <Ionicons name="checkmark-done-outline" size={17} color="#059669" />
              </View>
              <Text style={styles.cardVal}>
                {bookings.filter((b) => b.status === 'completed').length}
              </Text>
              <Text style={styles.cardLabel}>Completed Jobs</Text>
              <Text style={styles.cardSub}>Delivered</Text>
            </View>

            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#F5F3FF' }]}>
                <Ionicons name="star-outline" size={17} color="#7C3AED" />
              </View>
              <Text style={styles.cardVal}>{profile?.reviewCount || 0}</Text>
              <Text style={styles.cardLabel}>Client Reviews</Text>
              <Text style={styles.cardSub}>Military Families</Text>
            </View>
          </View>
        </View>

        {/* =====================================================
            RECENT BOOKINGS
        ===================================================== */}
        <View style={[styles.sectionWrap, { marginTop: 16 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Booking Inquiries</Text>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.BOOKINGS as any)}
            >
              <Text style={styles.seeAllText}>See all ({bookings.length})</Text>
            </Pressable>
          </View>

          {recentBookings.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="calendar-outline" size={28} color="#94A3B8" />
              </View>
              <Text style={styles.emptyTitle}>No bookings yet</Text>
              <Text style={styles.emptySub}>
                When military families request your services, their orders and scheduled dates will appear here.
              </Text>
            </View>
          ) : (
            recentBookings.map((b) => (
              <Pressable
                key={b.id}
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.BOOKINGS as any)}
                style={styles.bookingRowCard}
              >
                <View style={styles.bookingCardHeader}>
                  <Text style={styles.bookingServiceTitle} numberOfLines={1}>
                    {b.listing?.title || 'Service Booking'}
                  </Text>
                  <View
                    style={[
                      styles.orderBadge,
                      b.status === 'confirmed'
                        ? styles.orderBadgeConfirmed
                        : b.status === 'completed'
                        ? styles.orderBadgeCompleted
                        : styles.orderBadgePending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.orderBadgeText,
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

                <View style={styles.bookingCardMeta}>
                  <View style={styles.metaRow}>
                    <Ionicons name="person-outline" size={13} color="#64748B" />
                    <Text style={styles.metaText}>{b.customer?.name || 'Military Client'}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Ionicons name="calendar-outline" size={13} color="#64748B" />
                    <Text style={styles.metaText}>{b.scheduledDate || 'Date pending'}</Text>
                  </View>
                </View>

                <View style={styles.bookingCardFooter}>
                  <Text style={styles.payoutLabel}>Net Payout:</Text>
                  <Text style={styles.payoutVal}>
                    ${Number(b.providerAmount || b.providerNetPayout || b.totalAmount).toFixed(2)}
                  </Text>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F8',
    paddingBottom: 100,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionWrap: {
    paddingHorizontal: 20,
    marginTop: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarButton: {
    marginRight: 10,
  },
  avatarFallback: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#163B73',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarInitials: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerTextCol: {
    flex: 1,
  },
  greetingText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  businessTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 4,
  },
  badgeVerified: {
    backgroundColor: '#ECFDF5',
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  notifBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  heroCard: {
    borderRadius: 22,
    padding: 18,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 6,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroSubLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.7)',
    letterSpacing: 0.8,
  },
  heroAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 2,
  },
  heroActionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  heroActionPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#163B73',
  },
  heroStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 14,
  },
  heroStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  heroStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroStatVal: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroStatLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2A3A',
    marginBottom: 8,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  quickActionIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickActionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  miniCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  cardVal: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    marginTop: 2,
  },
  cardSub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  emptySub: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 16,
  },
  bookingRowCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  bookingCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  bookingServiceTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
    marginRight: 8,
  },
  orderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  orderBadgeConfirmed: {
    backgroundColor: '#ECFDF5',
  },
  orderBadgeCompleted: {
    backgroundColor: '#EFF6FF',
  },
  orderBadgePending: {
    backgroundColor: '#FEF3C7',
  },
  orderBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  bookingCardMeta: {
    flexDirection: 'row',
    gap: 14,
    marginVertical: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#64748B',
  },
  bookingCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  payoutLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  payoutVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
});
