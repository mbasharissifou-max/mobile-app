export interface PartnerJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  isRemote: boolean;
  salaryRange: string;
  applicantCount: number;
  isPublished: boolean;
  createdAt: string;
}