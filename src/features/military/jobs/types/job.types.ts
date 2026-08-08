export interface Job {
  id: string;
  title: string;
  company: string;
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
}

export type JobFilter = 'all' | 'remote' | 'part_time' | 'full_time' | 'military_friendly';

export interface JobFilterChip {
  id: JobFilter;
  label: string;
}