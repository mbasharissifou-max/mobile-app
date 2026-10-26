// src/features/military/properties/components/detail/CommuteCard.tsx
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import { ReportingTimePicker, formatTime12 } from './ReportingTimePicker';
import { useGetPropertyCommuteQuery } from '../../services/commuteApi';

export function CommuteCard({ propertyId }: { propertyId: string }) {
  const router = useRouter();
  const [reportingTime, setReportingTime] = useState('06:30');
  const { data, isFetching, isError } = useGetPropertyCommuteQuery({ propertyId, reportingTime });

  return (
    <SectionBlock label="Commute to base">
      <ReportingTimePicker value={reportingTime} onChange={setReportingTime} />

      <View style={styles.body}>
        {isFetching && !data ? (
          <ActivityIndicator color="#163B73" />
        ) : isError || !data ? (
          <Text style={styles.muted}>Commute estimate is unavailable right now.</Text>
        ) : !data.available ? (
          <Text style={styles.muted}>{data.reason ?? 'Commute estimate is unavailable for this home.'}</Text>
        ) : (
          <View>
            <View style={styles.headRow}>
              <Text style={styles.big}>
                {data.totalMinutes !== null ? `~${data.totalMinutes} min` : `~${data.distanceMiles} mi`}
              </Text>
              {isFetching && <ActivityIndicator size="small" color="#163B73" />}
            </View>
            {data.totalMinutes !== null && (
              <Text style={styles.sub}>
                door to base gate{data.distanceMiles !== null ? ` · ${data.distanceMiles} mi by road` : ''}
              </Text>
            )}
            {data.source === 'straight_line' && (
              <Text style={styles.muted}>Straight-line distance only — drive time isn’t available.</Text>
            )}
            {data.freeFlowMinutes !== null && (
              <View style={styles.rows}>
                <Row label="Light traffic" value={`${data.freeFlowMinutes} min`} />
                {data.rushMinutes !== null && <Row label="Rush hour" value={`${data.rushMinutes} min`} />}
                <Row
                  label="Gate wait (reported by base)"
                  value={data.gateDelayMinutes !== null ? `${data.gateDelayMinutes} min` : 'Not reported'}
                />
                {data.leaveBy && (
                  <Row label={`Leave by for ${formatTime12(reportingTime)}`} value={data.leaveBy} strong />
                )}
              </View>
            )}
            <Text style={styles.note}>{data.disclaimer}</Text>
          </View>
        )}
      </View>

      <Pressable
        style={styles.compareBtn}
        onPress={() =>
          router.push({ pathname: '/(military)/properties/compare-commute', params: { t: reportingTime } } as any)
        }
      >
        <Ionicons name="git-compare-outline" size={14} color="#163B73" />
        <Text style={styles.compareText}>Compare saved homes</Text>
      </Pressable>
    </SectionBlock>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, strong && styles.rowStrong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { marginTop: 14 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  big: { fontFamily: 'Inter_700Bold', fontSize: 24, lineHeight: 30, color: '#163B73' },
  sub: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 16, color: '#6A7282', marginBottom: 8 },
  muted: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 16, color: '#6A7282' },
  rows: { marginTop: 8, gap: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 16, color: '#364153' },
  rowValue: { fontFamily: 'Inter_700Bold', fontSize: 12, lineHeight: 16, color: '#364153' },
  rowStrong: { color: '#163B73' },
  note: { marginTop: 10, fontFamily: 'Inter_400Regular', fontSize: 10, lineHeight: 14, color: '#99A1AF' },
  compareBtn: {
    marginTop: 14,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
  },
  compareText: { fontFamily: 'Inter_700Bold', fontSize: 12, lineHeight: 16, color: '#163B73' },
});
