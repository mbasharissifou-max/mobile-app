import { useMemo } from 'react';
import { useGetMyJobsQuery } from '../../../jobs/services/jobsApi';
import { toPartnerJob } from '../../../jobs/utils/jobMappers';

/** Partner's own job listings, mapped for display. */
export function useJobs() {
  const { data, isLoading, error, refetch } = useGetMyJobsQuery();

  const jobs = useMemo(() => (data?.items ?? []).map(toPartnerJob), [data]);

  return {
    jobs,
    loading: isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load jobs.')
      : (null as string | null),
    refetch,
  };
}
