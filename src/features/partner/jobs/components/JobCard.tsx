import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import type { PartnerJobView } from '../../../jobs/utils/jobMappers';

interface Props {
  job: PartnerJobView;
  onPress: () => void;
}

const STATUS_LABEL: Record<PartnerJobView['status'], string> = {
  active: 'Active',
  pending: 'Pending Approval',
  draft: 'Draft',
  expired: 'Expired',
};

export default function JobCard({ job, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{job.title}</Text>
        {job.status !== 'active' && (
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{STATUS_LABEL[job.status]}</Text>
          </View>
        )}
      </View>
      <Text style={styles.company}>{job.company}</Text>
      <View style={styles.locationRow}>
        <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
        <Text style={styles.location}>{job.location}</Text>
        <View style={styles.modeBadge}>
          <Text style={styles.modeText}>{job.workMode}</Text>
        </View>
      </View>
      <View style={styles.chips}>
        <View style={styles.chip}>
          <Text style={styles.chipText}>{job.salary}</Text>
        </View>
      </View>
      <View style={styles.applicantsRow}>
        <Ionicons name="people-outline" size={14} color={colors.textMuted} />
        <Text style={styles.applicants}>
          {job.applicationCount} {job.applicationCount === 1 ? 'applicant' : 'applicants'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  statusBadge: { backgroundColor: colors.warningLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusText: { color: colors.warning, fontSize: 11, fontWeight: '600' },
  company: { color: colors.primary, fontSize: 13, fontWeight: '600', marginBottom: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  location: { color: colors.textSecondary, fontSize: 13 },
  modeBadge: { backgroundColor: colors.successLight, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6 },
  modeText: { color: colors.success, fontSize: 10, fontWeight: '600' },
  chips: { flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' },
  chip: { backgroundColor: colors.mutedBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  chipText: { color: colors.textSecondary, fontSize: 11, fontWeight: '500' },
  applicantsRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  applicants: { color: colors.textMuted, fontSize: 12 },
});
