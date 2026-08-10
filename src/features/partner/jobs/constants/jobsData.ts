import { PartnerJob } from '../types/job.types';
export const MOCK_JOBS: PartnerJob[] = [
  { id: 'job-1', title: 'Spouse Employment Coordinator', company: 'Army Community Service', location: 'Fort Liberty, NC', type: 'full-time', isRemote: false, salaryRange: '$45K - $55K', applicantCount: 12, isPublished: true, createdAt: '2024-01-10' },
  { id: 'job-2', title: 'Relocation Counselor', company: 'Booz Allen Hamilton', location: 'Remote', type: 'contract', isRemote: true, salaryRange: '$60K - $75K', applicantCount: 8, isPublished: true, createdAt: '2024-01-20' },
  { id: 'job-3', title: 'Youth Programs Assistant', company: 'MWR', location: 'Fort Liberty, NC', type: 'part-time', isRemote: false, salaryRange: '$15/hr', applicantCount: 0, isPublished: false, createdAt: '2024-02-01' },
];