// src/features/partner/reports/types/report.types.ts
export type ReportPriority = 'high' | 'medium' | 'low';

export type ReportStatus = 'open' | 'in_progress' | 'resolved' | 'rejected';

export interface PartnerReport {
  id: string;
  title: string;
  description: string;
  status: ReportStatus;
  priority: ReportPriority;
  familyName: string;
  submittedAt: string;
  category: string;
  createdAt?: string;
  assignedTo?: string;
}