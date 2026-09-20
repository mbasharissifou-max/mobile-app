// src/features/partner/jobs/types/job.types.ts

// 'pending' = published, waiting for admin approval (new).
export type JobStatus = 'active' | 'draft' | 'expired' | 'pending';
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
