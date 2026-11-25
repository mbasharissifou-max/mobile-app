// src/features/jobs/utils/jobMappers.ts
//
// The military job screens were built against display-friendly types
// (postedDate: '2 days ago', salaryDisplay: '$75,000 – $95,000 / yr').
// The backend uses lowercase enums and integer salaries. Everything that
// translates between the two lives here, so the UI code stays simple.

import type { ApiJobListing, ApiJobStatus } from '../services/jobsApi';
import type { Job as MilitaryJob } from '../../military/jobs/types/job.types';

/* ------------------------------------------------------------------ */
/* Salary                                                               */
/* ------------------------------------------------------------------ */

const fmtFull = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Military cards / details: "$75,000 – $95,000 / yr" */
export function salaryFull(min?: number | null, max?: number | null): string {
  if (min && max) return `${fmtFull(min)} – ${fmtFull(max)} / yr`;
  if (min) return `From ${fmtFull(min)} / yr`;
  if (max) return `Up to ${fmtFull(max)} / yr`;
  return 'Salary not specified';
}

/* ------------------------------------------------------------------ */
/* Dates                                                                */
/* ------------------------------------------------------------------ */

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/** ISO -> "Sep 15, 2026". Empty string when missing. */
export function formatDate(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

/** ISO -> "2 days ago" */
export function timeAgo(iso?: string | null): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const mins = Math.floor((Date.now() - then) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? '' : 's'} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months === 1 ? '' : 's'} ago`;
}

/* ------------------------------------------------------------------ */
/* Military: API job -> Job (list card + details)                       */
/* ------------------------------------------------------------------ */

export function toMilitaryJob(j: ApiJobListing, isSaved = false): MilitaryJob {
  const tags = [j.industry, j.qualification, j.experience].filter(
    (t): t is string => Boolean(t),
  );
  return {
    id: j.id,
    title: j.position,
    company: j.company,
    companyLogoUrl: j.companyLogoUrl ?? null,
    industry: j.industry ?? 'General',
    workMode: j.workMode,
    jobType: j.employmentType,
    salaryMin: j.salaryMin ?? 0,
    salaryMax: j.salaryMax ?? 0,
    salaryDisplay: salaryFull(j.salaryMin, j.salaryMax),
    tags,
    benefits: j.benefits.map((b) => b.benefit),
    description: j.about ?? 'No description provided.',
    postedDate: timeAgo(j.postedAt),
    isMilitaryFriendly: j.isMilitaryFriendly,
    isSaved,
    // ---- extra real fields the details screen now uses ----
    location: j.location ?? null,
    experience: j.experience ?? null,
    applyLink: j.applyLink ?? null,
    applicationDeadline: j.applicationDeadline
      ? formatDate(j.applicationDeadline)
      : null,
  };
}

export type { ApiJobStatus };
