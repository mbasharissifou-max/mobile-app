// src/features/partner/jobs/constants/jobsData.ts
import type { PartnerJob } from '../types/job.types';

// Figma chips: All, Active, Draft, Expired, Remote, Hybrid
export const JOB_FILTERS = ['All', 'Active', 'Draft', 'Expired', 'Remote', 'Hybrid'] as const;

// Figma stats row: 23 (green) / 7 (red) / 142 (navy)
export const JOB_STATS = {
  activeJobs: '23',
  expiredJobs: '7',
  applications: '142',
};

export const MOCK_JOBS: PartnerJob[] = [
  {
    id: '1',
    title: 'Project Manager',
    company: 'Booz Allen Hamilton',
    status: 'active',
    isMilitaryFriendly: true,
    location: 'Remote / Fort Liberty',
    workMode: 'Remote',
    salary: '$75k–$95k',
    expiresAt: 'Sep 15, 2026',
  },
  {
    id: '2',
    title: 'IT Support Specialist',
    company: 'SAIC',
    status: 'active',
    isMilitaryFriendly: true,
    location: 'Fayetteville, NC',
    workMode: 'Hybrid',
    salary: '$55k–$70k',
    expiresAt: 'Aug 31, 2026',
  },
  {
    id: '3',
    title: 'Customer Service Rep',
    company: 'USAA Financial Services',
    status: 'active',
    isMilitaryFriendly: true,
    location: 'Remote',
    workMode: 'Remote',
    salary: '$45k–$58k',
    expiresAt: 'Sep 1, 2026',
  },
  {
    id: '4',
    title: 'Systems Analyst',
    company: 'Leidos',
    status: 'expired',
    isMilitaryFriendly: false,
    location: 'Fort Liberty, NC',
    workMode: 'On-site',
    salary: '$85k–$110k',
    expiresAt: 'Jun 30, 2026',
  },
];