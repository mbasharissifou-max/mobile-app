export interface Job {
  id: string;
  title: string;
  company: string;
  /** Uploaded by the partner; null when none was provided. */
  companyLogoUrl: string | null;
  industry: string;
  workMode: 'remote' | 'hybrid' | 'onsite';
  jobType: 'full_time' | 'part_time' | 'contract';
  salaryMin: number;
  salaryMax: number;
  salaryDisplay: string;
  tags: string[];
  benefits: string[];
  description: string;
  postedDate: string;
  isMilitaryFriendly: boolean;
  isSaved: boolean;

  // ---- NEW: real values from the backend (previously hardcoded in the UI) ----
  location: string | null;
  experience: string | null;
  /** Partner's official apply link. null when the partner didn't provide one. */
  applyLink: string | null;
  /** Display string like "Sep 15, 2026". null = no deadline. */
  applicationDeadline: string | null;
}

export type JobFilter = 'all' | 'remote' | 'part_time' | 'full_time' | 'military_friendly';

export interface JobFilterChip {
  id: JobFilter;
  label: string;
}
