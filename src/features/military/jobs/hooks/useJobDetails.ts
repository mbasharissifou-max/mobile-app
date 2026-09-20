import { useMemo, useCallback, useState } from 'react';
import type { Job } from '../types/job.types';
import {
  useGetJobQuery,
  useGetSavedJobIdsQuery,
  useGetAppliedJobIdsQuery,
  useToggleSaveJobMutation,
  useApplyToJobMutation,
} from '../../../jobs/services/jobsApi';
import { toMilitaryJob } from '../../../jobs/utils/jobMappers';
import { useToast } from '@/shared/hooks/useToast';

export function useJobDetails(id: string) {
  const toast = useToast();

  const { data, isLoading, error, refetch } = useGetJobQuery(id, { skip: !id });
  const { data: savedIds = [] } = useGetSavedJobIdsQuery();
  const { data: appliedIds = [] } = useGetAppliedJobIdsQuery();

  const [toggleSaveMutation] = useToggleSaveJobMutation();
  const [applyMutation, { isLoading: isApplying }] = useApplyToJobMutation();

  // Set right after a successful apply so the button flips to "Applied"
  // immediately, before the applied-ids list has refetched.
  const [justApplied, setJustApplied] = useState(false);

  const isSaved = savedIds.includes(id);
  const hasApplied = justApplied || appliedIds.includes(id);

  const job: Job | null = useMemo(
    () => (data ? toMilitaryJob(data, isSaved) : null),
    [data, isSaved],
  );

  const toggleSave = useCallback(async () => {
    try {
      const res = await toggleSaveMutation(id).unwrap();
      toast.success(res.saved ? 'Job saved!' : 'Job unsaved');
    } catch (e) {
      toast.error('Could not update bookmark', (e as { message?: string })?.message);
    }
  }, [id, toggleSaveMutation, toast]);

  const handleApply = useCallback(async () => {
    if (hasApplied || isApplying) return;
    try {
      await applyMutation({ id }).unwrap();
      setJustApplied(true);
      toast.success('Application submitted!', 'Good luck 🎉');
    } catch (e) {
      const err = e as { message?: string; statusCode?: number };
      // 409 = already applied, or the deadline has passed. Show the server's reason.
      if (err.statusCode === 409 && /already applied/i.test(err.message ?? '')) {
        setJustApplied(true);
      }
      toast.error('Could not apply', err.message ?? 'Please try again.');
    }
  }, [id, hasApplied, isApplying, applyMutation, toast]);

  return {
    job,
    isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load this job.')
      : null,
    refetch,
    isSaved,
    toggleSave,
    hasApplied,
    isApplying,
    handleApply,
  };
}
