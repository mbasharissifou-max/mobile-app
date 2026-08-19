// src/features/partner/jobs/types/job.types.ts
export type JobStatus = 'active' | 'draft' | 'expired';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export interface PartnerJob {
  id: string;
  title: string;
  company: string;
  status: JobStatus;
  isMilitaryFriendly: boolean;
  location: string;
  workMode: WorkMode;
  salary: string;
  expiresAt: string;
}