import React from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useJobs } from '../hooks/useJobs';
import { JobCard } from '../components/JobCard';
import { JobFilterChips } from '../components/JobFilterChips';
import { colors } from '@/shared/theme/colors';
import type { Job } from '../types/job.types';

export default function JobsScreen() {
  const router = useRouter();
  const {
    jobs,
    activeFilter,
    searchQuery,
    handleToggleSave,
    handleFilterChange,
    setSearchQuery,
  } = useJobs();

  const handleJobPress = (job: Job) => {
    router.push(`/(military)/jobs/${job.id}` as any);
  };

  const renderItem = ({ item }: { item: Job }) => (
    <JobCard
      job={item}
      onSave={() => handleToggleSave(item.id)}
      onPress={() => handleJobPress(item)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Spouse Jobs</Text>
        <Text style={styles.subtitle}>
          Military-friendly remote & local jobs
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search jobs, companies, roles…"
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filter Chips */}
      <JobFilterChips
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Job List */}
      {jobs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="briefcase-outline"
            title="No jobs found"
            subtitle="Try adjusting your filters"
          />
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});