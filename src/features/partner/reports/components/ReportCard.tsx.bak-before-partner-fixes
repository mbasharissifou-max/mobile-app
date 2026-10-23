import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { PartnerReport, ReportPriority, ReportStatus } from '../types/report.types';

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

interface Props { report: PartnerReport; onPress: () => void; }

export default function ReportCard({ report, onPress }: Props) {
  const priorityColor = PRIORITY_COLORS[report.priority];
  const statusColor = STATUS_COLORS[report.status];
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Text style={styles.title} numberOfLines={1}>{report.title}</Text>
        <View style={[styles.priorityBadge, { backgroundColor: priorityColor + '22' }]}>
          <Text style={[styles.priorityText, { color: priorityColor }]}>{report.priority}</Text>
        </View>
      </View>
      <Text style={styles.familyName}>{report.familyName}</Text>
      <Text style={styles.description} numberOfLines={2}>{report.description}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <Text style={styles.time}>{report.submittedAt}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '22' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{report.status.replace('_', ' ')}</Text>
        </View>
      </View>
      {report.assignedTo && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
          <Ionicons name="person-outline" size={12} color={colors.textMuted} />
          <Text style={styles.assigned}>{report.assignedTo}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 },
  title: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  priorityText: { fontSize: 11, fontWeight: '600' },
  familyName: { color: colors.textSecondary, fontSize: 13, marginBottom: 4 },
  description: { color: colors.textMuted, fontSize: 12, lineHeight: 16 },
  time: { color: colors.textMuted, fontSize: 11 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '600', textTransform: 'capitalize' as const },
  assigned: { color: colors.textMuted, fontSize: 11 },
});