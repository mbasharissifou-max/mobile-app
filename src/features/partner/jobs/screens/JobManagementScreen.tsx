import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useJobs } from '../hooks/useJobs';

export default function JobManagementScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { jobs } = useJobs();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Jobs</Text>
          <Pressable onPress={() => router.push('/(partner)/create-job' as any)} style={{ backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }}><Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Create</Text></Pressable>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {jobs.map((job) => (
            <View key={job.id} style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }}>
              <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '700', marginBottom: 4 }}>{job.title}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13, marginBottom: 2 }}>{job.company} · {job.location}</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                <View style={{ backgroundColor: colors.mutedBg, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}><Text style={{ color: colors.textSecondary, fontSize: 11 }}>{job.type}</Text></View>
                <View style={{ backgroundColor: colors.mutedBg, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}><Text style={{ color: colors.textSecondary, fontSize: 11 }}>{job.salaryRange}</Text></View>
              </View>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 6 }}>{job.applicantCount} applicants</Text>
            </View>
          ))}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}