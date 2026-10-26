// src/features/military/properties/screens/CompareCommuteScreen.tsx
import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { ReportingTimePicker, REPORTING_TIMES } from '../components/detail/ReportingTimePicker';
import { useGetSavedCommutesQuery } from '../services/commuteApi';

export default function CompareCommuteScreen() {
  const router = useRouter();
  const { t } = useLocalSearchParams<{ t?: string }>();
  const [reportingTime, setReportingTime] = useState(
    t && REPORTING_TIMES.includes(String(t)) ? String(t) : '06:30',
  );
  const { data, isFetching, isError, refetch } = useGetSavedCommutesQuery({ reportingTime });

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color="#163B73" />
        </Pressable>
        <Text style={styles.title}>Compare commutes</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <ReportingTimePicker value={reportingTime} onChange={setReportingTime} />

        {isFetching && !data ? (
          <ActivityIndicator color="#163B73" style={styles.gap} />
        ) : isError ? (
          <Pressable onPress={() => refetch()} style={styles.gap}>
            <Text style={styles.muted}>Couldn’t load commutes. Tap to retry.</Text>
          </Pressable>
        ) : !data || data.length === 0 ? (
          <Text style={[styles.muted, styles.gap]}>
            Save a few homes first, then compare how long each takes to reach the base gate.
          </Text>
        ) : (
          <View style={styles.list}>
            {data.map((c, i) => (
              <Pressable
                key={c.propertyId}
                style={styles.card}
                onPress={() => router.push(`/(military)/properties/property-detail/${c.propertyId}` as any)}
              >
                <View style={styles.rank}>
                  <Text style={styles.rankText}>{i + 1}</Text>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.name} numberOfLines={1}>{c.title}</Text>
                  <Text style={styles.addr} numberOfLines={1}>{c.address}</Text>
                  <Text style={styles.detail}>
                    {c.available
                      ? [
                          c.distanceMiles !== null ? `${c.distanceMiles} mi` : null,
                          c.gateDelayMinutes ? `${c.gateDelayMinutes} min gate wait` : null,
                          c.leaveBy ? `leave by ${c.leaveBy}` : null,
                        ].filter(Boolean).join(' · ')
                      : c.reason ?? 'No estimate available'}
                  </Text>
                </View>
                <Text style={styles.total}>
                  {c.available && c.totalMinutes !== null ? `~${c.totalMinutes}m` : c.available ? `~${c.distanceMiles}mi` : '—'}
                </Text>
              </Pressable>
            ))}
            <Text style={styles.note}>{data[0]?.disclaimer}</Text>
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 18, lineHeight: 24, color: '#163B73' },
  content: { paddingHorizontal: 16, paddingBottom: 40 },
  gap: { marginTop: 24 },
  muted: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 18, color: '#6A7282' },
  list: { marginTop: 16, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  rank: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#163B73', alignItems: 'center', justifyContent: 'center' },
  rankText: { fontFamily: 'Inter_700Bold', fontSize: 12, color: '#FFFFFF' },
  cardBody: { flex: 1 },
  name: { fontFamily: 'Inter_700Bold', fontSize: 14, lineHeight: 18, color: '#101828' },
  addr: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 15, color: '#6A7282' },
  detail: { marginTop: 2, fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 15, color: '#364153' },
  total: { fontFamily: 'Inter_700Bold', fontSize: 16, color: '#163B73' },
  note: { marginTop: 4, fontFamily: 'Inter_400Regular', fontSize: 10, lineHeight: 14, color: '#99A1AF' },
});
