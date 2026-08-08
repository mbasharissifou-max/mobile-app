import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useJobDetails } from '../hooks/useJobDetails';
import { WorkModeBadge } from '../components/WorkModeBadge';
import { BenefitChip } from '../components/BenefitChip';
import { colors } from '@/shared/theme/colors';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { job, isSaved, toggleSave, isExpanded, toggleExpanded, handleApply } =
    useJobDetails(id);

  if (!job) {
    return (
      <ScreenWrapper safeTop={false}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Job not found</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Job Details</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Company Section */}
        <View style={styles.companySection}>
          <View style={styles.companyAvatar}>
            <Text style={styles.companyInitials}>
              {job.company.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </Text>
          </View>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>{job.company}</Text>
            <Text style={styles.industry}>{job.industry}</Text>
          </View>
        </View>

        {/* Job Title */}
        <Text style={styles.jobTitle}>{job.title}</Text>

        {/* Work Mode + Location */}
        <View style={styles.modeRow}>
          <WorkModeBadge mode={job.workMode} />
          <Text style={styles.salary}>{job.salaryDisplay}</Text>
        </View>

        {/* About Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About This Role</Text>
          <Text
            style={styles.description}
            numberOfLines={isExpanded ? undefined : 4}
          >
            {job.description}
          </Text>
          <Pressable onPress={toggleExpanded}>
            <Text style={styles.readMore}>
              {isExpanded ? 'Read Less' : 'Read More'}
            </Text>
          </Pressable>
        </View>

        {/* Benefits Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Benefits</Text>
          <View style={styles.benefitsGrid}>
            {job.benefits.map((benefit, index) => (
              <BenefitChip key={index} label={benefit} />
            ))}
          </View>
        </View>

        {/* Spacer for sticky footer */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.stickyFooter}>
        <Pressable style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyButtonText}>Apply Now</Text>
        </Pressable>
        <Pressable style={styles.saveButton} onPress={toggleSave}>
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={colors.primary}
          />
          <Text style={styles.saveButtonText}>
            {isSaved ? 'Saved' : 'Save Job'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#F5F5F0',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  companySection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  companyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyInitials: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  companyInfo: {
    gap: 2,
  },
  companyName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  industry: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  jobTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  salary: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 10,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    lineHeight: 22,
  },
  readMore: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    marginTop: 4,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  goBack: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  stickyFooter: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    flexDirection: 'row',
    gap: 10,
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 6,
  },
  saveButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
  },
});