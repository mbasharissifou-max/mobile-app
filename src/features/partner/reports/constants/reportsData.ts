import { PartnerReport } from '../types/report.types';
import { colors } from '../../../../shared/theme';

export const MOCK_REPORTS: PartnerReport[] = [
  { id: 'rpt-1', title: 'Housing Maintenance Issue', familyName: 'Rodriguez Family', status: 'open', priority: 'high', category: 'Housing', submittedAt: '2 hours ago', description: 'Broken HVAC unit in on-post housing' },
  { id: 'rpt-2', title: 'EFMP Accommodation Request', familyName: 'Williams Family', status: 'in_progress', priority: 'medium', category: 'Medical', submittedAt: '1 day ago', description: 'Need wheelchair accessible housing' },
  { id: 'rpt-3', title: 'Spouse Employment Barrier', familyName: 'Chen Family', status: 'resolved', priority: 'low', category: 'Employment', submittedAt: '3 days ago', description: 'License transfer issue for nursing spouse' },
];