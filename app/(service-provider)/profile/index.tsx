import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useGetProviderProfileQuery } from '@/features/service-provider/services/serviceProviderApi';
import { useAuth } from '@/shared/context/AuthContext';
import { ROUTES } from '@/constants/routes';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import ServiceProviderProfileSkeleton from '@/features/service-provider/components/ServiceProviderProfile.skeleton';

const PAYOUT_LABEL: Record<string, string> = {
  none: 'Not set up - tap to start',
  onboarding: 'Stripe needs a few more details',
  active: 'Connected - you can receive payouts',
  restricted: 'Stripe paused payouts - action needed',
};

export default function ProviderProfileScreen() {
  const router = useRouter();
  const { logout, user } = useAuth();
  const { data: profile, isLoading, refetch } = useGetProviderProfileQuery();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  function handleLogout() {
    setShowLogoutModal(true);
  }

  const businessName = profile?.businessName || user?.name || 'Service Provider';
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
      onRefresh={refetch}
      contentPadding={16}
      safeTop
      safeBottom={false}
    >
      <View style={[styles.container, { paddingBottom: 100 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Provider Profile</Text>
          <Text style={styles.subtitle}>
            Business identity, payout configuration, and account settings.
          </Text>
        </View>

        {isLoading ? (
          <ServiceProviderProfileSkeleton />
        ) : (
          <>
            {/* Business Info Card */}
            <View style={styles.card}>
              <View style={styles.avatarRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarInitials}>{initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.businessName}>{profile?.businessName}</Text>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>
                      ★ {Number(profile?.rating || 5).toFixed(1)} ({profile?.reviewCount || 0} reviews)
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoDivider} />

              <View style={styles.infoRow}>
                <Ionicons name="call-outline" size={16} color="#64748B" />
                <Text style={styles.infoText}>{profile?.contactPhone || 'No phone'}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={16} color="#64748B" />
                <Text style={styles.infoText}>{profile?.contactEmail || user?.email || 'No email'}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={16} color="#64748B" />
                <Text style={styles.infoText}>
                  {[profile?.city, profile?.state].filter(Boolean).join(', ') || 'Location not set'}
                </Text>
              </View>

            </View>

            {/* Payouts & Stripe Connect */}
            <View style={styles.card}>
              <Text style={styles.cardHeading}>Stripe Payments &amp; Payouts</Text>
              <Text style={styles.cardSub}>
                Earnings are processed via Stripe Connect with automatic deduction of platform commissions.
              </Text>

              <Pressable
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.PAYOUTS as any)}
                style={styles.payoutStatusBox}
              >
                <Ionicons name="card" size={24} color="#163B73" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.payoutStatusTitle}>Stripe payout account</Text>
                  <Text style={styles.payoutStatusSub}>
                    {PAYOUT_LABEL[profile?.stripeAccountStatus ?? 'none']}
                  </Text>
                </View>
                <View
                  style={[
                    styles.activePill,
                    profile?.stripeAccountStatus !== 'active' && { backgroundColor: '#FEF3C7' },
                  ]}
                >
                  <Text
                    style={[
                      styles.activePillText,
                      profile?.stripeAccountStatus !== 'active' && { color: '#B45309' },
                    ]}
                  >
                    {profile?.stripeAccountStatus === 'active' ? 'Active' : 'Set up'}
                  </Text>
                </View>
              </Pressable>

              <View style={styles.tierBox}>
                <Ionicons
                  name={profile?.isTopPerforming ? 'ribbon' : 'pricetag-outline'}
                  size={18}
                  color={profile?.isTopPerforming ? '#D97706' : '#2563EB'}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.tierTitle}>
                    {profile?.isTopPerforming
                      ? 'Top-Performing Provider (Reduced 5% Commission)'
                      : 'Standard Provider Tier (10% Commission)'}
                  </Text>
                  <Text style={styles.tierSub}>
                    Top ratings and high order completion unlock reduced commission take-rates.
                  </Text>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.card}>
              <Pressable
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
                style={styles.menuItem}
              >
                <Ionicons name="add-circle-outline" size={20} color="#163B73" />
                <Text style={styles.menuText}>Publish a New Listing</Text>
                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
              </Pressable>

              <View style={styles.menuDivider} />

              <Pressable
                onPress={() => router.push(ROUTES.SERVICE_PROVIDER.LISTINGS as any)}
                style={styles.menuItem}
              >
                <Ionicons name="pricetags-outline" size={20} color="#163B73" />
                <Text style={styles.menuText}>Manage Existing Listings</Text>
                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
              </Pressable>

              <View style={styles.menuDivider} />

              <Pressable onPress={handleLogout} style={styles.menuItem}>
                <Ionicons name="log-out-outline" size={20} color="#DC2626" />
                <Text style={[styles.menuText, { color: '#DC2626' }]}>Sign Out</Text>
                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
              </Pressable>
            </View>
          </>
        )}
      </View>
      <ConfirmModal
        visible={showLogoutModal}
        title="Sign Out"
        message="Are you sure you want to log out of your provider account?"
        confirmLabel="Sign Out"
        cancelLabel="Cancel"
        icon="log-out-outline"
        variant="danger"
        onConfirm={async () => {
          setShowLogoutModal(false);
          await logout();
        }}
        onCancel={() => setShowLogoutModal(false)}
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
  cardHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 18,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#163B73',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  businessName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  ratingBadge: {
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D97706',
  },
  infoDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#475569',
  },
  payoutStatusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
    gap: 12,
  },
  payoutStatusTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  payoutStatusSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  activePill: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  activePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  tierBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    gap: 10,
  },
  tierTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
  },
  tierSub: {
    fontSize: 11,
    color: '#3B82F6',
    marginTop: 2,
    lineHeight: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
});
