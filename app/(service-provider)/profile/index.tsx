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
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useGetProviderProfileQuery } from '@/features/service-provider/services/serviceProviderApi';
import { useAuth } from '@/shared/context/AuthContext';
import { ROUTES } from '@/constants/routes';

export default function ProviderProfileScreen() {
  const router = useRouter();
  const { logout, user } = useAuth();
  const { data: profile, isLoading } = useGetProviderProfileQuery();

  function handleLogout() {
    Alert.alert('Sign Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => logout() },
    ]);
  }

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Provider Profile</Text>
          <Text style={styles.subtitle}>
            Business identity, payout configuration, and account settings.
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#1E3A8A" />
          </View>
        ) : (
          <>
            {/* Business Info Card */}
            <View style={styles.card}>
              <View style={styles.avatarRow}>
                <View style={styles.avatar}>
                  <Ionicons name="business" size={28} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.businessName}>{profile?.businessName}</Text>
                  <Text style={styles.categoryName}>
                    {profile?.category?.toUpperCase()}
                  </Text>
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
                <Text style={styles.infoText}>{user?.email || profile?.contactEmail}</Text>
              </View>

              {profile?.city && (
                <View style={styles.infoRow}>
                  <Ionicons name="location-outline" size={16} color="#64748B" />
                  <Text style={styles.infoText}>
                    {profile.city}, {profile.state}
                  </Text>
                </View>
              )}

              {profile?.description && (
                <Text style={styles.aboutText}>{profile.description}</Text>
              )}
            </View>

            {/* Payout & Stripe Status */}
            <View style={styles.card}>
              <Text style={styles.sectionHeader}>Stripe Payouts &amp; Commission</Text>
              <Text style={styles.sectionSub}>
                Customer payments are processed securely via Stripe. Commission is deducted automatically and remaining funds transfer directly.
              </Text>

              <View style={styles.stripeStatusBox}>
                <Ionicons name="card-outline" size={22} color="#059669" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.stripeStatusTitle}>Payout Status: Active</Text>
                  <Text style={styles.stripeStatusSub}>
                    Direct transfers enabled for verified bookings
                  </Text>
                </View>
              </View>

              <View style={styles.feeInfoRow}>
                <Text style={styles.feeLabel}>Effective Commission Rate:</Text>
                <Text style={styles.feeValue}>
                  {profile?.commissionRateOverride != null
                    ? `${profile.commissionRateOverride}% (Custom Rate)`
                    : profile?.isTopPerforming
                    ? '5.0% (Top-Performer Tier)'
                    : '10.0% (Platform Standard)'}
                </Text>
              </View>
            </View>

            {/* Sign out */}
            <Pressable onPress={handleLogout} style={styles.logoutBtn}>
              <Ionicons name="log-out-outline" size={18} color="#DC2626" />
              <Text style={styles.logoutText}>Log Out</Text>
            </Pressable>
          </>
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
    marginBottom: 16,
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 1,
  },
  ratingBadge: {
    marginTop: 4,
  },
  ratingText: {
    fontSize: 11,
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
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#334155',
  },
  aboutText: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 8,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  sectionSub: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 12,
    lineHeight: 16,
  },
  stripeStatusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 8,
    gap: 10,
    marginBottom: 12,
  },
  stripeStatusTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#065F46',
  },
  stripeStatusSub: {
    fontSize: 11,
    color: '#047857',
  },
  feeInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  feeLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  feeValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 6,
    marginTop: 10,
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 14,
  },
});
