import type { PartnerReport, ReportPriority, ReportStatus, ReportStats, ReportType } from '../types/report.types';
import type { ApiReport } from '../services/partnerReportsApi';

const PRIORITY: Record<string, ReportPriority> = { high: 'High', normal: 'Normal', low: 'Low' };
const TYPE: Record<string, ReportType> = { property: 'Property', user: 'User', resource: 'Resource', other: 'Other' };

const stamp = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `${date} · ${time}`;
};

const dotColor = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('resolved')) return '#22C55E'; // green
  if (t.includes('submitted')) return '#EF4444'; // red
  return '#275DAD'; // navy
};

export function mapReport(r: ApiReport): PartnerReport {
  const p = r.property;
  return {
    id: r.id,
    reporterName: r.reporter?.name ?? 'Anonymous',
    location: p ? `${p.title} · ${p.city}, ${p.state}` : '',
    date: new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    priority: PRIORITY[r.priority] ?? 'Normal',
    status: (r.status === 'resolved' ? 'Resolved' : 'Pending') as ReportStatus,
    type: TYPE[r.targetType] ?? 'Other',
    description: r.description,
    archived: !!r.archivedAt,
    timeline: [...(r.timeline ?? [])]
      .sort((a, b) => new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime())
      .map((t) => ({ id: t.id, title: t.title, actor: t.actor, timestamp: stamp(t.occurredAt), dotColor: dotColor(t.title) })),
  };
}

export function reportStats(reports: PartnerReport[]): ReportStats {
  return {
    pending: reports.filter((r) => r.status === 'Pending').length,
    resolved: reports.filter((r) => r.status === 'Resolved').length,
    highPriority: reports.filter((r) => r.priority === 'High' && r.status === 'Pending').length,
  };
}
