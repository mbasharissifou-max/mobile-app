import { useState } from 'react';
import { MOCK_JOBS } from '../constants/jobsData';
export function useJobs() {
  const [jobs] = useState(MOCK_JOBS);
  return { jobs, loading: false, error: null as string | null, refetch: () => {} };
}