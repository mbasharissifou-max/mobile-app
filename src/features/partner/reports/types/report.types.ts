export interface PartnerReport {
  id: string;
  title: string;
  familyName: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'high' | 'medium' | 'low';
  category: string;
  submittedAt: string;
  description: string;
}