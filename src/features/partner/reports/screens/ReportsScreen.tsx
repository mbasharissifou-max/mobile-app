import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useReports } from '../hooks/useReports';
import { ReportPriority, ReportStatus } from '../types/report.types';

const PRIORITY_COLORS: Record<ReportPriority, string> = {
  high: colors.error,
  medium: colors.warning,
  low: colors.success,
};

const STATUS_COLORS: Record<ReportStatus, string> = {
  open: colors.info,
  in_progress: colors.warning,
  resolved: colors.success,
  rejected: colors.error,
};

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { reports } = useReports();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Reports</Text>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {reports.map((rpt) => (
            <Pressable
              key={rpt.id}
              style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}
              onPress={() => router.push(`/(partner)/reports/${rpt.id}` as any)}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 }}>{rpt.title}</Text>
                <View style={{ backgroundColor: PRIORITY_COLORS[rpt.priority] + '22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
                  <Text style={{ color: PRIORITY_COLORS[rpt.priority], fontSize: 11, fontWeight: '600' }}>{rpt.priority}</Text>
                </View>
              </View>
              <Text style={{ color: colors.textSecondary, fontSize: 13, marginBottom: 2 }}>{rpt.familyName} · {rpt.category}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }} numberOfLines={1}>{rpt.description}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <Text style={{ color: colors.textMuted, fontSize: 11 }}>{rpt.submittedAt}</Text>
                <View style={{ backgroundColor: STATUS_COLORS[rpt.status] + '22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
                  <Text style={{ color: STATUS_COLORS[rpt.status], fontSize: 11, fontWeight: '600' }}>{rpt.status.replace('_', ' ')}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}