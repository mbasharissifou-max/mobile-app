import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { PartnerJob } from '../types/job.types';
interface Props { job: PartnerJob; onPress: () => void; }
export default function JobCard({ job, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Text style={styles.title}>{job.title}</Text>
        {!job.isPublished && <View style={styles.draftBadge}><Text style={styles.draftText}>Draft</Text></View>}
      </View>
      <Text style={styles.company}>{job.company}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}><Ionicons name="location-outline" size={14} color={colors.textSecondary} /><Text style={styles.location}>{job.location}</Text>{job.isRemote && <View style={styles.remoteBadge}><Text style={styles.remoteText}>Remote</Text></View>}</View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' }}><View style={styles.chip}><Text style={styles.chipText}>{job.type === 'full-time' ? 'Full Time' : job.type === 'part-time' ? 'Part Time' : 'Contract'}</Text></View><View style={styles.chip}><Text style={styles.chipText}>{job.salaryRange}</Text></View></View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 }}><Ionicons name="people-outline" size={14} color={colors.textMuted} /><Text style={styles.applicants}>{job.applicantCount} applicants</Text></View>
    </Pressable>
  );
}
const styles = StyleSheet.create({ card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 }, title: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 }, draftBadge: { backgroundColor: colors.warningLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }, draftText: { color: colors.warning, fontSize: 11, fontWeight: '600' }, company: { color: colors.primary, fontSize: 13, fontWeight: '600', marginBottom: 2 }, location: { color: colors.textSecondary, fontSize: 13 }, remoteBadge: { backgroundColor: colors.successLight, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6 }, remoteText: { color: colors.success, fontSize: 10, fontWeight: '600' }, chip: { backgroundColor: colors.mutedBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }, chipText: { color: colors.textSecondary, fontSize: 11, fontWeight: '500' }, applicants: { color: colors.textMuted, fontSize: 12 } });
