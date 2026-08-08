import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import { WorkModeBadge } from './WorkModeBadge';
import type { Job } from '../types/job.types';

interface JobCardProps {
  job: Job;
  onSave: () => void;
  onPress: () => void;
}

const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: 'Full-time',
  part_time: 'Part-time',
  contract: 'Contract',
};

export function JobCard({ job, onSave, onPress }: JobCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Top Row: Company + Badge */}
      <View style={styles.topRow}>
        <Text style={styles.company} numberOfLines={1}>
          {job.company}
        </Text>
        {job.isMilitaryFriendly && (
          <View style={styles.milBadge}>
            <Ionicons name="shield-checkmark" size={12} color="#FFFFFF" />
            <Text style={styles.milBadgeText}>Military Friendly</Text>
          </View>
        )}
      </View>

      {/* Job Title */}
      <Text style={styles.title} numberOfLines={1}>
        {job.title}
      </Text>

      {/* Mode + Type */}
      <View style={styles.modeRow}>
        <WorkModeBadge mode={job.workMode} />
        <Text style={styles.jobType}>{JOB_TYPE_LABELS[job.jobType]}</Text>
      </View>

      {/* Salary */}
      <Text style={styles.salary}>{job.salaryDisplay}</Text>

      {/* Tags */}
      <View style={styles.tagsRow}>
        {job.tags.slice(0, 3).map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.posted}>{job.postedDate}</Text>
        <Pressable onPress={onSave} hitSlop={8}>
          <Ionicons
            name={job.isSaved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={job.isSaved ? colors.primary : colors.textSecondary}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  company: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    flex: 1,
  },
  milBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 3,
  },
  milBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobType: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  salary: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  posted: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
});