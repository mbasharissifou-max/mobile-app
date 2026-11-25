import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Linking,
  AppState,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetPayoutsQuery,
  useCreatePayoutOnboardingLinkMutation,
  useCreatePayoutDashboardLinkMutation,
  type PayoutSetupStatus,
} from '@/features/service-provider/services/serviceProviderApi';
import { useToast } from '@/shared/hooks/useToast';

const STATUS: Record<PayoutSetupStatus, { title: string; text: string; color: string; bg: string }> = {
  none: {
    title: 'Payouts not set up',
    text: 'Connect a bank account through Stripe so families can book you and you can get paid.',
    color: '#B45309',
    bg: '#FFFBEB',
  },
  onboarding: {
    title: 'Almost there',
    text: 'Stripe still needs a few details before you can receive payouts.',
    color: '#B45309',
    bg: '#FFFBEB',
  },
  active: {
    title: 'Payouts are on',
    text: 'Money for completed jobs is sent to your bank account through Stripe.',
    color: '#047857',
    bg: '#ECFDF5',
  },
  restricted: {
    title: 'Stripe paused your payouts',
    text: 'Stripe needs more information. Open Stripe to fix it.',
    color: '#B91C1C',
    bg: '#FEF2F2',
  },
};

function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'message' in err) {
    const m = (err as { message?: unknown }).message;
    if (typeof m === 'string' && m) return m;
  }
  return fallback;
}

export default function PayoutsScreen() {
  const router = useRouter();
  const toast = useToast();
  const { data, isLoading, isFetching, refetch } = useGetPayoutsQuery();
  const [createOnboardingLink, { isLoading: openingSetup }] = useCreatePayoutOnboardingLinkMutation();
  const [createDashboardLink, { isLoading: openingDashboard }] = useCreatePayoutDashboardLinkMutation();
  const leftForStripe = useRef(false);

  // Coming back from Stripe (deep link or app switch): refresh the status.
  useFocusEffect(
    useCallback(() => {
      void refetch();
    }, [refetch]),
  );
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active' && leftForStripe.current) {
        leftForStripe.current = false;
        void refetch();
      }
    });
    return () => sub.remove();
  }, [refetch]);

  async function openSetup() {
    try {
      const { url } = await createOnboardingLink().unwrap();
      leftForStripe.current = true;
      await Linking.openURL(url);
    } catch (err) {
      toast.error('Could not open Stripe', errorMessage(err, 'Please try again.'));
    }
  }

  async function openDashboard() {
    try {
      const { url } = await createDashboardLink().unwrap();
      await Linking.openURL(url);
    } catch (err) {
      toast.error('Could not open Stripe', errorMessage(err, 'Please try again.'));
    }
  }

  const status = data ? STATUS[data.setup.status] : null;

  return (
    <ScreenWrapper scrollable onRefresh={refetch} safeTop safeBottom contentPadding={16}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </Pressable>
        <Text style={styles.title}>Payouts</Text>
        {isFetching && <ActivityIndicator size="small" color="#163B73" style={{ marginLeft: 'auto' }} />}
      </View>

      {isLoading || !data || !status ? (
        <ActivityIndicator style={{ marginTop: 40 }} color="#163B73" />
      ) : (
        <View style={{ gap: 14 }}>
          <View style={[styles.statusCard, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusTitle, { color: status.color }]}>{status.title}</Text>
            <Text style={[styles.statusText, { color: status.color }]}>{status.text}</Text>
            {data.setup.requirementsDue.length > 0 && data.setup.status !== 'active' && (
              <Text style={[styles.statusText, { color: status.color, marginTop: 6 }]}>
                Stripe is asking for {data.setup.requirementsDue.length} more{' '}
                {data.setup.requirementsDue.length === 1 ? 'detail' : 'details'}.
              </Text>
            )}

            {data.setup.status !== 'active' ? (
              <Pressable onPress={openSetup} disabled={openingSetup} style={styles.primaryBtn}>
                {openingSetup ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryText}>
                    {data.setup.hasAccount ? 'Continue setup on Stripe' : 'Set up payouts with Stripe'}
                  </Text>
                )}
              </Pressable>
            ) : (
              <Pressable onPress={openDashboard} disabled={openingDashboard} style={styles.secondaryBtn}>
                {openingDashboard ? (
                  <ActivityIndicator color="#163B73" />
                ) : (
                  <Text style={styles.secondaryText}>Open Stripe: payout history & bank</Text>
                )}
              </Pressable>
            )}
          </View>

          {!data.setup.isVerified && (
            <View style={styles.noteCard}>
              <Ionicons name="shield-outline" size={18} color="#1D4ED8" />
              <Text style={styles.noteText}>
                HouseOps is reviewing your business. Your services appear to families once you
                are approved and payouts are set up.
              </Text>
            </View>
          )}

          <View style={styles.card}>
            <Text style={styles.cardHeading}>Earnings</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Paid out to you</Text>
              <Text style={styles.rowValue}>${data.earnings.paidOut.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Waiting for jobs to finish</Text>
              <Text style={styles.rowValue}>${data.earnings.held.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Paid jobs</Text>
              <Text style={styles.rowValue}>{data.earnings.completedJobs}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardHeading}>How you get paid</Text>
            <Text style={styles.howText}>
              1. A family books and pays in the app. HouseOps holds the payment.{'\n'}
              2. You do the job and tap “Mark Done” on the booking.{'\n'}
              3. You're paid when the family confirms, or automatically after{' '}
              {data.earnings.autoReleaseDays} days. HouseOps keeps its commission; the rest goes
              to your bank through Stripe.
            </Text>
          </View>
        </View>
      )}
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
  statusCard: { borderRadius: 16, padding: 16, gap: 4 },
  statusTitle: { fontSize: 16, fontWeight: '800' },
  statusText: { fontSize: 13, lineHeight: 19 },
  primaryBtn: {
    marginTop: 12,
    backgroundColor: '#163B73',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  secondaryText: { color: '#163B73', fontWeight: '700', fontSize: 14 },
  noteCard: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
  },
  noteText: { flex: 1, fontSize: 13, color: '#1E3A8A', lineHeight: 19 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  cardHeading: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { fontSize: 14, color: '#475569' },
  rowValue: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  howText: { fontSize: 13, color: '#475569', lineHeight: 21 },
});
