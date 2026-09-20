import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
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
    <View style={styles.card}>
      {/* Top Row: Company + Badge */}
      <View style={styles.topRow}>
        <View style={styles.companyRow}>
          {job.companyLogoUrl ? (
            <Image source={{ uri: job.companyLogoUrl }} style={styles.logo} />
          ) : null}
          <Text style={styles.company} numberOfLines={1}>
            {job.company}
          </Text>
        </View>
        {job.isMilitaryFriendly && (
          <View style={styles.milBadge}>
            <Ionicons name="shield-checkmark" size={12} color="#FFFFFF" />
            <Text style={styles.milBadgeText}>Military Friendly</Text>
          </View>
        )}
      </View>

      {/* Job Title */}
      <Text style={styles.title} numberOfLines={2}>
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
        <View style={styles.footerActions}>
          <Pressable onPress={onSave} hitSlop={8}>
            <Ionicons
              name={job.isSaved ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={job.isSaved ? colors.primary : colors.textSecondary}
            />
          </Pressable>
          <Pressable style={styles.applyButton} onPress={onPress}>
            <Text style={styles.applyText}>Apply</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    marginBottom: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  companyRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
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
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  milBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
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
    color: '#163B73',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#F0FDF4',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#008236',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  posted: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  footerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  applyButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 7,
  },
  applyText: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
});
