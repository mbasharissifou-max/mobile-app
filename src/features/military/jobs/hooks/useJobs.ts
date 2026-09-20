import { useState, useMemo, useCallback, useEffect } from 'react';
import { useFocusEffect } from 'expo-router';
import type { Job, JobFilter } from '../types/job.types';
import {
  useBrowseJobsQuery,
  useGetSavedJobIdsQuery,
  useToggleSaveJobMutation,
} from '../../../jobs/services/jobsApi';
import { toMilitaryJob } from '../../../jobs/utils/jobMappers';
import { useToast } from '@/shared/hooks/useToast';

/** Wait this long after the last keystroke before asking the server. */
const SEARCH_DEBOUNCE_MS = 350;

export function useJobs() {
  const toast = useToast();
  const [activeFilter, setActiveFilter] = useState<JobFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useBrowseJobsQuery(debouncedSearch ? { search: debouncedSearch } : undefined);

  // Re-check every time the screen comes into focus, so a job an admin
  // approved after the first load appears without a manual pull-to-refresh.
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const { data: savedIdList = [] } = useGetSavedJobIdsQuery();
  const [toggleSave] = useToggleSaveJobMutation();

  const savedIds = useMemo(() => new Set(savedIdList), [savedIdList]);

  const filteredJobs = useMemo<Job[]>(() => {
    let result = (data?.items ?? []).map((j) => toMilitaryJob(j, savedIds.has(j.id)));

    switch (activeFilter) {
      case 'remote':
        result = result.filter((j) => j.workMode === 'remote');
        break;
      case 'part_time':
        result = result.filter((j) => j.jobType === 'part_time');
        break;
      case 'full_time':
        result = result.filter((j) => j.jobType === 'full_time');
        break;
      case 'military_friendly':
        result = result.filter((j) => j.isMilitaryFriendly);
        break;
      default:
        break;
    }
    return result;
  }, [data, activeFilter, savedIds]);

  const handleToggleSave = useCallback(
    async (id: string) => {
      try {
        // Optimistic update lives in jobsApi.toggleSaveJob, so the bookmark flips instantly.
        await toggleSave(id).unwrap();
      } catch (e) {
        toast.error('Could not update bookmark', (e as { message?: string })?.message);
      }
    },
    [toggleSave, toast],
  );

  const handleFilterChange = useCallback((filter: JobFilter) => {
    setActiveFilter(filter);
  }, []);

  return {
    jobs: filteredJobs,
    activeFilter,
    searchQuery,
    savedIds,
    isLoading,
    isFetching,
    error: error ? ((error as { message?: string }).message ?? 'Could not load jobs.') : null,
    refetch,
    handleToggleSave,
    handleFilterChange,
    setSearchQuery,
  };
}
