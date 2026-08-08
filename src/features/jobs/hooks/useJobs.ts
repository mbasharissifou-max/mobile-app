import { useState, useMemo, useCallback } from 'react';
import type { Job, JobFilter } from '../types/job.types';
import { MOCK_JOBS } from '../constants/jobsData';

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [activeFilter, setActiveFilter] = useState<JobFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(MOCK_JOBS.filter((j) => j.isSaved).map((j) => j.id))
  );

  const filteredJobs = useMemo(() => {
    let result = jobs.map((j) => ({
      ...j,
      isSaved: savedIds.has(j.id),
    }));

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(query) ||
          j.company.toLowerCase().includes(query) ||
          j.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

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
  }, [jobs, activeFilter, searchQuery, savedIds]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleFilterChange = useCallback((filter: JobFilter) => {
    setActiveFilter(filter);
  }, []);

  return {
    jobs: filteredJobs,
    activeFilter,
    searchQuery,
    savedIds,
    handleToggleSave,
    handleFilterChange,
    setSearchQuery,
  };
}