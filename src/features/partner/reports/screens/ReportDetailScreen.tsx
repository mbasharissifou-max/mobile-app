import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { MOCK_REPORTS } from '../constants/reportsData';

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const report = MOCK_REPORTS.find((r) => r.id === id);

  if (!report) return <ScreenWrapper paddingHorizontal={20} safeTop><Text style={{ color: colors.textSecondary, marginTop: 40 }}>Not found</Text></ScreenWrapper>;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700', flex: 1 }}>{report.title}</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{report.familyName} · {report.category}</Text>
          <Text style={{ color: colors.textPrimary, fontSize: 14, lineHeight: 20 }}>{report.description}</Text>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>Submitted {report.submittedAt}</Text>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}