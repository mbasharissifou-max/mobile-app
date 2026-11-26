import React, { useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useGetProviderProfileQuery,
  useGetMyListingsQuery,
  useGetMyBookingsQuery,
  useGetPayoutsQuery,
} from '@/features/service-provider/services/serviceProviderApi';
import { ROUTES } from '@/constants/routes';
import { AnnouncementsCard } from '@/features/announcements/AnnouncementsCard';

import ServiceProviderHomeSkeleton from '@/features/service-provider/components/ServiceProviderHome.skeleton';

export default function ServiceProviderHomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { width } = useWindowDimensions();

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

  const { data: payouts, refetch: refetchPayouts } = useGetPayoutsQuery();

  const handleRefresh = useCallback(async () => {
    await Promise.allSettled([
      refetchProfile(),
      refetchListings(),
      refetchBookings(),
      refetchPayouts(),
    ]);
  }, [refetchProfile, refetchListings, refetchBookings, refetchPayouts]);

  if (loadingProfile) {
    return (
      <ScreenWrapper scrollable safeTop safeBottom={false} contentPadding={0}>
        <View style={{ paddingTop: insets.top + 8 }}>
          <ServiceProviderHomeSkeleton />
        </View>
      </ScreenWrapper>
    );
  }

  const activeListingsCount = listings.filter((l) => l.isActive).length;
  // Paid bookings still to be done.
  const pendingBookings = bookings.filter((b) => b.status === 'confirmed');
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
      safeTop
      safeBottom={false}
    >
      <View >
        {/* =====================================================
            HEADER (Matches Landlord & Military flow)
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
                size={13}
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
              <Ionicons name="notifications-outline" size={22} color="#163B73" />
            </Pressable>
          </View>
        </View>

        {/* =====================================================
            HERO CARD (LinearGradient brand card)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <LinearGradient
            colors={['#163B73', '#2563EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View style={styles.heroTop}>
              <View>
                <Text style={styles.heroSubLabel}>PAID OUT TO YOU</Text>
                <Text style={styles.heroAmount}>
                  ${(payouts?.earnings.paidOut ?? 0).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Text>
                {!!payouts && payouts.earnings.held > 0 && (
                  <Text style={styles.heroStatLabel}>
                    + ${payouts.earnings.held.toFixed(2)} waiting for completed jobs
                  </Text>
                )}
              </View>
              <Pressable
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.PAYOUTS as any)}
                style={styles.stripeTag}
              >
                <Ionicons name="card-outline" size={12} color="#FFFFFF" />
                <Text style={styles.stripeTagText}>
                  {payouts?.setup.status === 'active' ? 'Payouts on' : 'Set up payouts'}
                </Text>
              </Pressable>
            </View>

            <View style={styles.heroDivider} />

            <View style={styles.heroStatsRow}>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>{activeListingsCount}</Text>
                <Text style={styles.heroStatLabel}>Active Listings</Text>
              </View>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>{bookings.length}</Text>
                <Text style={styles.heroStatLabel}>Total Orders</Text>
              </View>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatVal}>
                  {profile && profile.reviewCount > 0
                    ? `★ ${Number(profile.rating).toFixed(1)}`
                    : 'New'}
                </Text>
                <Text style={styles.heroStatLabel}>Rating</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <AnnouncementsCard seeAllRoute="/(service-provider)/announcements" />

        {payouts && !payouts.setup.bookable && (
          <View style={styles.sectionWrap}>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.PAYOUTS as any)}
              style={styles.visibilityBanner}
            >
              <Ionicons name="eye-off-outline" size={20} color="#B45309" />
              <View style={{ flex: 1 }}>
                <Text style={styles.visibilityTitle}>Families can't see your services yet</Text>
                <Text style={styles.visibilityText}>
                  {!payouts.setup.isVerified && payouts.setup.status !== 'active'
                    ? 'HouseOps is reviewing your business, and you still need to set up payouts.'
                    : !payouts.setup.isVerified
                      ? 'HouseOps is reviewing your business. We will notify you when you are approved.'
                      : 'Set up payouts so families can book and pay you.'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#B45309" />
            </Pressable>
          </View>
        )}

        {/* =====================================================
            PRIMARY ACTION (Create Listing)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <Pressable
            onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
            style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
          >
            <LinearGradient
              colors={['#163B73', '#2563EB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0.8 }}
              style={styles.actionGradient}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="add" size={22} color="#FFFFFF" />
              </View>
              <View style={styles.actionTextColumn}>
                <Text style={styles.actionBtnTitle}>Publish New Service Listing</Text>
                <Text style={styles.actionBtnSub}>Offer services to relocating military families</Text>
              </View>
              <View style={styles.actionChevronCircle}>
                <Ionicons name="arrow-forward" size={15} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </Pressable>
        </View>

        {/* =====================================================
            METRICS GRID (4-Box Summary)
        ===================================================== */}
        <View style={styles.sectionWrap}>
          <View style={styles.gridRow}>
            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="pricetag-outline" size={18} color="#2563EB" />
              </View>
              <Text style={styles.cardVal}>{listings.length}</Text>
              <Text style={styles.cardLabel}>All Listings</Text>
              <Text style={styles.cardSub}>{activeListingsCount} Published</Text>
            </View>

            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="time-outline" size={18} color="#D97706" />
              </View>
              <Text style={styles.cardVal}>{pendingBookings.length}</Text>
              <Text style={styles.cardLabel}>Upcoming Jobs</Text>
              <Text style={styles.cardSub}>Needs Action</Text>
            </View>
          </View>

          <View style={[styles.gridRow, { marginTop: 12 }]}>
            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#ECFDF5' }]}>
                <Ionicons name="checkmark-done-outline" size={18} color="#059669" />
              </View>
              <Text style={styles.cardVal}>
                {bookings.filter((b) => b.status === 'completed').length}
              </Text>
              <Text style={styles.cardLabel}>Completed Jobs</Text>
              <Text style={styles.cardSub}>Delivered</Text>
            </View>

            <View style={styles.miniCard}>
              <View style={[styles.iconCircle, { backgroundColor: '#F5F3FF' }]}>
                <Ionicons name="star-outline" size={18} color="#7C3AED" />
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
        <View style={styles.sectionWrap}>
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
                <Ionicons name="calendar-outline" size={32} color="#94A3B8" />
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
                    <Text style={styles.metaText}>
                      {b.scheduledDate
                        ? new Date(b.scheduledDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })
                        : 'Date pending'}
                    </Text>
                  </View>
                </View>

                <View style={styles.bookingCardFooter}>
                  <Text style={styles.payoutLabel}>
                    {b.releasedAt ? 'Paid to you:' : 'You will receive:'}
                  </Text>
                  <Text style={styles.payoutVal}>${b.providerAmount.toFixed(2)}</Text>
                </View>
              </Pressable>
            ))
          )}
        </View>

        {/* Keep the last item clear of the floating tab bar */}
        <View style={{ height: insets.bottom + 110 }} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  visibilityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
  },
  visibilityTitle: { fontSize: 14, fontWeight: '700', color: '#92400E' },
  visibilityText: { fontSize: 12, color: '#92400E', marginTop: 2, lineHeight: 17 },
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionWrap: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarButton: {
    marginRight: 12,
  },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#163B73',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerTextCol: {
    flex: 1,
  },
  greetingText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  businessTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  badgeVerified: {
    backgroundColor: '#ECFDF5',
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  notifBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  heroCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroSubLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.75)',
    letterSpacing: 0.8,
  },
  heroAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  stripeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stripeTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 16,
  },
  heroStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroStatItem: {
    flex: 1,
  },
  heroStatVal: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 2,
  },
  actionButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 6,
  },
  actionButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  actionIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  actionTextColumn: {
    flex: 1,
  },
  actionBtnTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  actionBtnSub: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
    fontWeight: '500',
  },
  actionChevronCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  miniCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cardVal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  cardLabel: {
    fontSize: 13,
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
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  bookingRowCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  bookingCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookingServiceTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
    marginRight: 8,
  },
  orderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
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
    fontSize: 11,
    fontWeight: '700',
  },
  bookingCardMeta: {
    flexDirection: 'row',
    gap: 16,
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
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  payoutLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  payoutVal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#059669',
  },
});
