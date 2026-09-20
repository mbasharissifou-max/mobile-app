// src/features/jobs/utils/jobMappers.ts
//
// The screens were built against display-friendly types
// (partner: 'Remote' | 'On-site', salary: '$75k–$95k';
//  military: postedDate: '2 days ago', salaryDisplay: '$75,000 – $95,000 / yr').
// The backend uses lowercase enums and integer salaries. Everything that
// translates between the two lives here, so the UI code stays simple.

import type {
  ApiEmploymentType,
  ApiJobListing,
  ApiJobStatus,
  ApiWorkMode,
} from '../services/jobsApi';
import type { PartnerJob, WorkMode as PartnerWorkMode } from '../../partner/jobs/types/job.types';
import type { Job as MilitaryJob } from '../../military/jobs/types/job.types';

/* ------------------------------------------------------------------ */
/* Work mode                                                            */
/* ------------------------------------------------------------------ */

const WORK_MODE_TO_DISPLAY: Record<ApiWorkMode, PartnerWorkMode> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  onsite: 'On-site',
};

const DISPLAY_TO_WORK_MODE: Record<PartnerWorkMode, ApiWorkMode> = {
  Remote: 'remote',
  Hybrid: 'hybrid',
  'On-site': 'onsite',
};

export const toApiWorkMode = (m: PartnerWorkMode): ApiWorkMode =>
  DISPLAY_TO_WORK_MODE[m];

/* ------------------------------------------------------------------ */
/* Employment type (Full-time / Part-time / Contract)                   */
/* ------------------------------------------------------------------ */

export type EmploymentDisplay = 'Full-time' | 'Part-time' | 'Contract';

export const EMPLOYMENT_OPTIONS: EmploymentDisplay[] = [
  'Full-time',
  'Part-time',
  'Contract',
];

const EMPLOYMENT_TO_DISPLAY: Record<ApiEmploymentType, EmploymentDisplay> = {
  full_time: 'Full-time',
  part_time: 'Part-time',
  contract: 'Contract',
};

const DISPLAY_TO_EMPLOYMENT: Record<EmploymentDisplay, ApiEmploymentType> = {
  'Full-time': 'full_time',
  'Part-time': 'part_time',
  Contract: 'contract',
};

export const toApiEmploymentType = (e: EmploymentDisplay): ApiEmploymentType =>
  DISPLAY_TO_EMPLOYMENT[e];
export const fromApiEmploymentType = (e: ApiEmploymentType): EmploymentDisplay =>
  EMPLOYMENT_TO_DISPLAY[e];

/* ------------------------------------------------------------------ */
/* Salary                                                               */
/* ------------------------------------------------------------------ */

/** "$60,000 – $80,000", "60k-80k", "$75k", "75000" -> { min, max } (either may be undefined). */
export function parseSalary(input: string): { salaryMin?: number; salaryMax?: number } {
  const text = input.trim().toLowerCase();
  if (!text) return {};

  const nums: number[] = [];
  const re = /(\d[\d,]*\.?\d*)\s*(k)?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const raw = parseFloat(m[1].replace(/,/g, ''));
    if (Number.isNaN(raw)) continue;
    nums.push(Math.round(m[2] ? raw * 1000 : raw));
  }
  if (nums.length === 0) return {};
  if (nums.length === 1) return { salaryMin: nums[0] };
  const [a, b] = nums;
  return { salaryMin: Math.min(a, b), salaryMax: Math.max(a, b) };
}

const fmtShort = (n: number) =>
  n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${n}`;
const fmtFull = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Partner list card: "$75k–$95k" */
export function salaryShort(min?: number | null, max?: number | null): string {
  if (min && max) return `${fmtShort(min)}–${fmtShort(max)}`;
  if (min) return `From ${fmtShort(min)}`;
  if (max) return `Up to ${fmtShort(max)}`;
  return 'Not specified';
}

/** Military cards / details: "$75,000 – $95,000 / yr" */
export function salaryFull(min?: number | null, max?: number | null): string {
  if (min && max) return `${fmtFull(min)} – ${fmtFull(max)} / yr`;
  if (min) return `From ${fmtFull(min)} / yr`;
  if (max) return `Up to ${fmtFull(max)} / yr`;
  return 'Salary not specified';
}

/** Back into an editable string for the create/edit form. */
export function salaryToInput(min?: number | null, max?: number | null): string {
  if (min && max) return `${fmtFull(min)} – ${fmtFull(max)}`;
  if (min) return fmtFull(min);
  if (max) return fmtFull(max);
  return '';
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

/** ISO -> "2026-09-15" (what the form's date fields show and send). */
export function isoToDateInput(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

/** True for a valid "YYYY-MM-DD" (or empty). */
export const isValidDateInput = (v: string) =>
  v === '' || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime()));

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
/* Partner: API job -> PartnerJob (Job Management card)                 */
/* ------------------------------------------------------------------ */

/** PartnerJob plus the two extra things the Job Management card now shows. */
export interface PartnerJobView extends PartnerJob {
  /** Set when an admin rejected the listing; shown to the partner so they can fix it. */
  rejectionReason?: string | null;
  applicationCount: number;
}

export function toPartnerJob(j: ApiJobListing): PartnerJobView {
  return {
    id: j.id,
    title: j.position,
    company: j.company,
    status: j.status,
    isMilitaryFriendly: j.isMilitaryFriendly,
    location: j.location ?? 'Not specified',
    workMode: WORK_MODE_TO_DISPLAY[j.workMode],
    salary: salaryShort(j.salaryMin, j.salaryMax),
    expiresAt: j.expiresAt ? formatDate(j.expiresAt) : 'No expiry',
    rejectionReason: j.rejectionReason ?? null,
    applicationCount: j.applicationCount ?? 0,
  };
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
