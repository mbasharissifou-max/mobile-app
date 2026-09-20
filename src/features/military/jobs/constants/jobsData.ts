import type { JobFilterChip } from '../types/job.types';

// Filter chips on the Spouse Jobs screen.
// (The jobs themselves now come from the API, see hooks/useJobs.ts.)
export const JOB_FILTERS: JobFilterChip[] = [
  { id: 'all', label: 'All' },
  { id: 'remote', label: 'Remote' },
  { id: 'part_time', label: 'Part-time' },
  { id: 'full_time', label: 'Full-time' },
  { id: 'military_friendly', label: 'Military Friendly' },
];
