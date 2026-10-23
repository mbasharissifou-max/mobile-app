export type ReportPriority = 'High' | 'Normal' | 'Low';
export type ReportStatus = 'Pending' | 'Resolved';
export type ReportType = 'Property' | 'User' | 'Resource' | 'Other';

/** Single entry in the report activity timeline */
export interface ReportTimelineEntry {
  id: string;
  title: string;        // e.g. "Report submitted"
  actor: string;        // e.g. "Williams, Sarah"
  timestamp: string;    // e.g. "Jul 17, 2026 · 10:14 AM"
  dotColor: string;     // red = submitted, navy = received, green = resolved
}

export interface PartnerReport {
  id: string;
  reporterName: string;
  location: string;
  date: string;
  priority: ReportPriority;
  status: ReportStatus;
  type: ReportType;
  description: string;
  archived: boolean;
  timeline: ReportTimelineEntry[];
}

export interface ReportStats {
  pending: number;
  resolved: number;
  highPriority: number;
}
