import { useState, useMemo, useCallback } from 'react';
import { router } from 'expo-router';
import type { Job } from '../types/job.types';
import { MOCK_JOBS } from '../constants/jobsData';
import { useToast } from '@/shared/hooks/useToast';

export function useJobDetails(id: string) {
  const toast = useToast();
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const job = useMemo(() => {
    return MOCK_JOBS.find((j) => j.id === id) || null;
  }, [id]);

  const toggleSave = useCallback(() => {
    setIsSaved((prev) => {
      const next = !prev;
      toast.success(next ? 'Job saved!' : 'Job unsaved');
      return next;
    });
  }, [toast]);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const handleApply = useCallback(() => {
    toast.success('Application submitted! Good luck 🎉');
    setTimeout(() => router.back(), 1500);
  }, [toast]);

  return {
    job,
    isSaved,
    toggleSave,
    isExpanded,
    toggleExpanded,
    handleApply,
  };
}