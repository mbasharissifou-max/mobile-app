import React from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { useJobs } from '../hooks/useJobs';
import { JobCard } from '../components/JobCard';
import { JobFilterChips } from '../components/JobFilterChips';
import { SpouseResources } from '../components/SpouseResources';
import { colors } from '@/shared/theme/colors';
import type { Job } from '../types/job.types';

function JobListSkeleton() {
  return (
    <View style={styles.listContent}>
      {[0, 1, 2].map((i) => (
        <View key={i} style={styles.skeletonCard}>
          <Skeleton width="40%" height={13} borderRadius={4} />
          <Skeleton width="80%" height={18} borderRadius={4} />
          <Skeleton width="55%" height={13} borderRadius={4} />
          <Skeleton width="35%" height={16} borderRadius={4} />
        </View>
      ))}
    </View>
  );
}

export default function JobsScreen() {
  const router = useRouter();
  const {
    jobs,
    activeFilter,
    searchQuery,
    isLoading,
    isFetching,
    error,
    refetch,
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

  const renderBody = () => {
    if (isLoading) return <JobListSkeleton />;

    if (error && jobs.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <ErrorState message={error} onRetry={refetch} />
        </View>
      );
    }

    if (jobs.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="briefcase-outline"
            title="No jobs found"
            subtitle={
              searchQuery || activeFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'New spouse jobs will show up here once they are approved'
            }
          />
          <SpouseResources />
        </View>
      );
    }

    return (
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<SpouseResources />}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            tintColor={colors.primary}
          />
        }
      />
    );
  };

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
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* Filter Chips */}
      <JobFilterChips
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Job List */}
      {renderBody()}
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
  skeletonCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});
