import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import { colors } from '@/shared/theme/colors';
import { usePartnerOverview } from '../../home/hooks/usePartnerOverview';

const STATUS_LABEL: Record<string, { label: string; color: string; bg: string }> = {
  active: { label: 'Active', color: '#00A63E', bg: 'rgba(0,201,80,0.12)' },
  pending: { label: 'Pending approval', color: '#D97706', bg: 'rgba(254,154,0,0.14)' },
  suspended: { label: 'Suspended', color: '#DC2626', bg: 'rgba(239,68,68,0.12)' },
};

function formatMemberSince(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

/** Read-only account status. Plans and billing are not part of the partner program. */
export default function MembershipScreen() {
  const router = useRouter();
  const overview = usePartnerOverview();
  const { refreshControl } = usePullToRefresh(overview.refetch);

  const status = STATUS_LABEL[overview.accountStatus] ?? null;
  const since = formatMemberSince(overview.memberSince);

  const rows: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }[] = [
    { icon: 'person-outline', label: 'Account type', value: 'Base Partner' },
    { icon: 'business-outline', label: 'Installation', value: overview.baseName || 'Not linked yet' },
    { icon: 'calendar-outline', label: 'Member since', value: since || '—' },
    { icon: 'mail-outline', label: 'Account email', value: overview.email || '—' },
  ];

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.replace('/(partner)/profile' as any)} hitSlop={8} accessibilityRole="button" accessibilityLabel="Go back">
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Membership</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.card}>
          <View style={styles.statusRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Partner Membership</Text>
              <Text style={styles.cardText}>Your Base Partner account is free to use.</Text>
            </View>
            {status ? (
              <View style={[styles.badge, { backgroundColor: status.bg }]}>
                <Text style={[styles.badgeText, { color: status.color }]}>{status.label}</Text>
              </View>
            ) : null}
          </View>

          <View style={[styles.verifyRow, overview.isVerified ? styles.verifyOk : styles.verifyPending]}>
            <Ionicons
              name={overview.isVerified ? 'shield-checkmark' : 'time-outline'}
              size={16}
              color={overview.isVerified ? '#00A63E' : '#D97706'}
            />
            <Text style={[styles.verifyText, { color: overview.isVerified ? '#00A63E' : '#B45309' }]}>
              {overview.isVerified ? 'Verified Base Partner' : 'Verification pending - the HouseOps team is reviewing your account'}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          {rows.map((row, i) => (
            <View key={row.label} style={[styles.row, i < rows.length - 1 && styles.rowBordered]}>
              <View style={styles.iconCircle}>
                <Ionicons name={row.icon} size={14} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowLabel}>{row.label}</Text>
                <Text style={styles.rowValue}>{row.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.footnote}>
          Questions about your account? Open Help Center from your profile to reach the HouseOps team.
        </Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  card: { marginHorizontal: 20, marginBottom: 16, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 12 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  cardText: { fontSize: 13, fontFamily: 'Inter_400Regular', color: colors.textSecondary, lineHeight: 18, marginTop: 2 },
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  badgeText: { fontSize: 11, fontFamily: 'Inter_700Bold' },
  verifyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 12, padding: 10 },
  verifyOk: { backgroundColor: 'rgba(0,201,80,0.08)' },
  verifyPending: { backgroundColor: 'rgba(254,154,0,0.10)' },
  verifyText: { flex: 1, fontSize: 12, lineHeight: 17, fontFamily: 'Inter_600SemiBold' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  rowBordered: { borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)' },
  iconCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primaryXLight, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { fontSize: 11, fontFamily: 'Inter_500Medium', color: colors.textSecondary },
  rowValue: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginTop: 1 },
  footnote: { marginHorizontal: 24, fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular', color: colors.textSecondary, textAlign: 'center' },
});
