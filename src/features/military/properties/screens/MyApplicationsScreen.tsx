// "My applications": every property the family applied to, with status and a
// withdraw action. GET /properties/applications/mine, PATCH .../:id/withdraw.
import React, { useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useToast } from '@/shared/hooks/useToast';
import {
  useGetMyApplicationsQuery,
  useWithdrawApplicationMutation,
  type ApiApplication,
  type ApplicationStatus,
} from '../services/propertiesApi';

const STATUS: Record<ApplicationStatus, { label: string; bg: string; fg: string }> = {
  new: { label: 'Pending', bg: '#FEF3C7', fg: '#B45309' },
  accepted: { label: 'Accepted', bg: '#ECFDF5', fg: '#059669' },
  rejected: { label: 'Declined', bg: '#FEE2E2', fg: '#B91C1C' },
  withdrawn: { label: 'Withdrawn', bg: '#F1F5F9', fg: '#64748B' },
};

const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '-';

export default function MyApplicationsScreen() {
  const toast = useToast();
  const { data = [], isLoading, refetch } = useGetMyApplicationsQuery();
  const [withdraw, { isLoading: withdrawing }] = useWithdrawApplicationMutation();
  const [target, setTarget] = useState<ApiApplication | null>(null);

  const confirmWithdraw = async () => {
    if (!target) return;
    try {
      await withdraw(target.id).unwrap();
      toast.success('Application withdrawn');
    } catch (e) {
      toast.error('Could not withdraw', (e as { message?: string }).message ?? 'Please try again.');
    } finally {
      setTarget(null);
    }
  };

  return (
    <ScreenWrapper scrollable onRefresh={refetch} contentPadding={16} safeTop safeBottom>
      <View style={s.nav}>
        <Pressable onPress={() => router.back()} style={s.back} hitSlop={8}>
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </Pressable>
        <Text style={s.title}>My Applications</Text>
      </View>

      {isLoading ? (
        <ActivityIndicator color="#163B73" style={{ marginTop: 32 }} />
      ) : data.length === 0 ? (
        <View style={s.empty}>
          <Ionicons name="document-text-outline" size={36} color="#94A3B8" />
          <Text style={s.emptyTitle}>No applications yet</Text>
          <Text style={s.emptySub}>Homes you apply to will show up here.</Text>
        </View>
      ) : (
        data.map((a) => {
          const st = STATUS[a.status] ?? STATUS.new;
          const img = a.property?.images?.[0]?.url;
          return (
            <Pressable
              key={a.id}
              style={s.card}
              onPress={() =>
                a.property && router.push(`/(military)/properties/property-detail/${a.propertyId}` as any)
              }
            >
              <View style={s.row}>
                {img ? <Image source={{ uri: img }} style={s.thumb} /> : <View style={[s.thumb, s.thumbEmpty]} />}
                <View style={{ flex: 1 }}>
                  <Text style={s.cardTitle} numberOfLines={1}>
                    {a.property?.title ?? 'Listing removed'}
                  </Text>
                  {a.property ? (
                    <Text style={s.sub}>
                      {a.property.city}, {a.property.state}
                    </Text>
                  ) : null}
                  <Text style={s.sub}>
                    Applied {fmtDate(a.submittedAt)} · Move-in {fmtDate(a.moveInDate)}
                  </Text>
                </View>
                <View style={[s.pill, { backgroundColor: st.bg }]}>
                  <Text style={[s.pillText, { color: st.fg }]}>{st.label}</Text>
                </View>
              </View>
              {a.status === 'new' || a.status === 'accepted' ? (
                <View style={s.actions}>
                  {a.conversationId ? (
                    <Pressable
                      onPress={() => router.push(`/(military)/messages/${a.conversationId}` as any)}
                      style={s.linkBtn}
                    >
                      <Ionicons name="chatbubble-outline" size={14} color="#163B73" />
                      <Text style={s.linkText}>Message</Text>
                    </Pressable>
                  ) : null}
                  <Pressable onPress={() => setTarget(a)} style={s.linkBtn} disabled={withdrawing}>
                    <Ionicons name="close-circle-outline" size={14} color="#B91C1C" />
                    <Text style={[s.linkText, { color: '#B91C1C' }]}>Withdraw</Text>
                  </Pressable>
                </View>
              ) : null}
            </Pressable>
          );
        })
      )}

      <ConfirmModal
        visible={!!target}
        title="Withdraw application"
        message={`Withdraw your application for "${target?.property?.title ?? 'this home'}"? The landlord will be notified.`}
        confirmLabel="Withdraw"
        cancelLabel="Keep"
        icon="close-circle-outline"
        variant="danger"
        onConfirm={confirmWithdraw}
        onCancel={() => setTarget(null)}
      />
    </ScreenWrapper>
  );
}

const s = StyleSheet.create({
  nav: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  back: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#F1F5F9',
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  empty: { alignItems: 'center', marginTop: 48, gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  emptySub: { fontSize: 13, color: '#64748B' },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 12,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 56, height: 56, borderRadius: 10 },
  thumbEmpty: { backgroundColor: '#E2E8F0' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  sub: { fontSize: 12, color: '#64748B', marginTop: 2 },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  pillText: { fontSize: 11, fontWeight: '700' },
  actions: {
    flexDirection: 'row', justifyContent: 'flex-end', gap: 16, marginTop: 10,
    paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  linkBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  linkText: { fontSize: 12, fontWeight: '700', color: '#163B73' },
});
