// src/features/jobs/services/jobsApi.ts
//
// One RTK Query slice for the whole job flow:
//   Partner  -> /partner/job-listings   (create / edit / duplicate / delete / applications)
//   Military -> /job-listings           (browse / detail / save / apply)
//
// Responses are already unwrapped from the backend envelope by `apiBaseQuery`
// (see src/store/baseQuery.ts), so the types below describe the inner `data`.

import { createApi } from '@reduxjs/toolkit/query/react';
import { File } from 'expo-file-system';
import { apiBaseQuery } from '../../../store/baseQuery';

/* ------------------------------------------------------------------ */
/* Backend enums (lowercase / snake_case, exactly as the API sends)     */
/* ------------------------------------------------------------------ */

export type ApiJobStatus = 'pending' | 'active' | 'draft' | 'expired';
export type ApiWorkMode = 'remote' | 'hybrid' | 'onsite';
export type ApiEmploymentType = 'full_time' | 'part_time' | 'contract';
export type ApiApplicationStatus =
  | 'applied'
  | 'reviewed'
  | 'shortlisted'
  | 'rejected';

/* ------------------------------------------------------------------ */
/* Shapes (mirror the backend entities)                                 */
/* ------------------------------------------------------------------ */

export interface ApiJobBenefit {
  jobListingId: string;
  benefit: string;
}

/** Mirrors `JobListing` (backend: job-listing.entity.ts). */
export interface ApiJobListing {
  id: string;
  postedBy: string;
  status: ApiJobStatus;
  rejectionReason?: string | null;
  position: string;
  company: string;
  companyWebsite?: string | null;
  companyLogoUrl?: string | null;
  industry?: string | null;
  location?: string | null;
  workMode: ApiWorkMode;
  employmentType: ApiEmploymentType;
  salaryMin?: number | null;
  salaryMax?: number | null;
  clearance: string;
  experience?: string | null;
  qualification?: string | null;
  about?: string | null;
  isMilitaryFriendly: boolean;
  applyLink?: string | null;
  applicationDeadline?: string | null;
  hasBeenApproved: boolean;
  postedAt: string;
  expiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
  benefits: ApiJobBenefit[];
  /** Only present on the partner's own list (GET /partner/job-listings). */
  applicationCount?: number;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiPartnerStats {
  activeJobs: number;
  expiredJobs: number;
  applications: number;
}

export interface ApiJobApplicant {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
}

export interface ApiJobApplicationRow {
  id: string;
  status: ApiApplicationStatus;
  note: string | null;
  appliedAt: string;
  applicant: ApiJobApplicant;
}

export interface ApiMyApplication {
  id: string;
  status: ApiApplicationStatus;
  appliedAt: string;
  job: ApiJobListing;
}

/* ------------------------------------------------------------------ */
/* Request bodies                                                       */
/* ------------------------------------------------------------------ */

export interface UploadedImage {
  url: string;
  publicId: string;
}

export interface JobWriteBody {
  position: string;
  company: string;
  companyWebsite?: string;
  companyLogoUrl?: string;
  industry?: string;
  location?: string;
  workMode: ApiWorkMode;
  employmentType: ApiEmploymentType;
  salaryMin?: number;
  salaryMax?: number;
  experience?: string;
  qualification?: string;
  about?: string;
  isMilitaryFriendly?: boolean;
  benefits?: string[];
  applyLink?: string;
  /** ISO date, e.g. "2026-10-15" */
  applicationDeadline?: string;
  /** ISO date, e.g. "2026-11-01" */
  expiresAt?: string;
  /** false/omitted = Save Draft (no approval). true = Publish (needs approval). */
  publish?: boolean;
}

export interface ListMineArgs {
  status?: ApiJobStatus;
  page?: number;
  pageSize?: number;
}

export interface BrowseArgs {
  search?: string;
  workMode?: ApiWorkMode;
  employmentType?: ApiEmploymentType;
  page?: number;
  pageSize?: number;
}

/* ------------------------------------------------------------------ */
/* API                                                                  */
/* ------------------------------------------------------------------ */

export const jobsApi = createApi({
  reducerPath: 'jobsApi',
  baseQuery: apiBaseQuery,
  tagTypes: [
    'PartnerJobs',
    'PartnerStats',
    'JobApplications',
    'BrowseJobs',
    'JobDetail',
    'SavedJobIds',
    'SavedJobs',
    'AppliedJobIds',
  ],
  endpoints: (builder) => ({
    /* ───────────── Partner ───────────── */

    getMyJobs: builder.query<Paginated<ApiJobListing>, ListMineArgs | void>({
      query: (args) => ({
        url: '/partner/job-listings',
        params: { pageSize: 100, ...(args ?? {}) },
      }),
      providesTags: ['PartnerJobs'],
    }),

    getMyJobStats: builder.query<ApiPartnerStats, void>({
      query: () => ({ url: '/partner/job-listings/stats' }),
      providesTags: ['PartnerStats'],
    }),

    getMyJob: builder.query<ApiJobListing, string>({
      query: (id) => ({ url: `/partner/job-listings/${id}` }),
      providesTags: (_r, _e, id) => [{ type: 'JobDetail', id }],
    }),

    createJob: builder.mutation<ApiJobListing, JobWriteBody>({
      query: (body) => ({ url: '/partner/job-listings', method: 'POST', body }),
      // BrowseJobs too, so the military list never serves a stale cache.
      invalidatesTags: ['PartnerJobs', 'PartnerStats', 'BrowseJobs'],
    }),

    updateJob: builder.mutation<
      ApiJobListing,
      { id: string; body: Partial<JobWriteBody> }
    >({
      query: ({ id, body }) => ({
        url: `/partner/job-listings/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        'PartnerJobs',
        'PartnerStats',
        'BrowseJobs',
        { type: 'JobDetail', id },
      ],
    }),

    deleteJob: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/partner/job-listings/${id}`, method: 'DELETE' }),
      invalidatesTags: ['PartnerJobs', 'PartnerStats', 'BrowseJobs'],
    }),

    // Company logo upload (multipart). Returns { url, publicId }.
    // SDK 57's fetch only accepts Blob-like parts, so wrap the picked URI in
    // expo-file-system's File (same pattern as authApi.ts) — NOT { uri, name, type }.
    uploadCompanyLogo: builder.mutation<
      UploadedImage,
      { uri: string; name: string }
    >({
      query: ({ uri, name }) => {
        const form = new FormData();
        form.append('file', new File(uri), name);
        return { url: '/uploads/company-logo', method: 'POST', body: form };
      },
    }),

    getJobApplications: builder.query<Paginated<ApiJobApplicationRow>, string>({
      query: (jobId) => ({
        url: `/partner/job-listings/${jobId}/applications`,
        params: { pageSize: 100 },
      }),
      providesTags: (_r, _e, jobId) => [{ type: 'JobApplications', id: jobId }],
    }),

    updateApplicationStatus: builder.mutation<
      { id: string; status: ApiApplicationStatus },
      { applicationId: string; jobId: string; status: ApiApplicationStatus }
    >({
      query: ({ applicationId, status }) => ({
        url: `/partner/job-listings/applications/${applicationId}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_r, _e, { jobId }) => [
        { type: 'JobApplications', id: jobId },
      ],
    }),

    /* ───────────── Military ───────────── */

    browseJobs: builder.query<Paginated<ApiJobListing>, BrowseArgs | void>({
      query: (args) => ({
        url: '/job-listings',
        params: { pageSize: 100, ...(args ?? {}) },
      }),
      providesTags: ['BrowseJobs'],
    }),

    getJob: builder.query<ApiJobListing, string>({
      query: (id) => ({ url: `/job-listings/${id}` }),
      providesTags: (_r, _e, id) => [{ type: 'JobDetail', id }],
    }),

    getSavedJobIds: builder.query<string[], void>({
      query: () => ({ url: '/job-listings/saved/ids' }),
      providesTags: ['SavedJobIds'],
    }),

    getSavedJobs: builder.query<ApiJobListing[], void>({
      query: () => ({ url: '/job-listings/saved/mine' }),
      providesTags: ['SavedJobs'],
    }),

    getAppliedJobIds: builder.query<string[], void>({
      query: () => ({ url: '/job-listings/applications/ids' }),
      providesTags: ['AppliedJobIds'],
    }),

    getMyApplications: builder.query<ApiMyApplication[], void>({
      query: () => ({ url: '/job-listings/applications/mine' }),
      providesTags: ['AppliedJobIds'],
    }),

    toggleSaveJob: builder.mutation<{ saved: boolean }, string>({
      query: (id) => ({ url: `/job-listings/${id}/save`, method: 'POST' }),
      // Optimistic: flip the bookmark instantly, roll back if the call fails.
      onQueryStarted: async (id, { dispatch, queryFulfilled }) => {
        const patch = dispatch(
          jobsApi.util.updateQueryData('getSavedJobIds', undefined, (draft) => {
            const i = draft.indexOf(id);
            if (i >= 0) draft.splice(i, 1);
            else draft.push(id);
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: ['SavedJobs'],
    }),

    applyToJob: builder.mutation<
      { id: string; jobListingId: string; status: ApiApplicationStatus },
      { id: string; note?: string }
    >({
      query: ({ id, note }) => ({
        url: `/job-listings/${id}/apply`,
        method: 'POST',
        body: note ? { note } : {},
      }),
      invalidatesTags: ['AppliedJobIds', 'PartnerStats'],
    }),
  }),
});

export const {
  useGetMyJobsQuery,
  useGetMyJobStatsQuery,
  useGetMyJobQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useUploadCompanyLogoMutation,
  useGetJobApplicationsQuery,
  useUpdateApplicationStatusMutation,
  useBrowseJobsQuery,
  useGetJobQuery,
  useGetSavedJobIdsQuery,
  useGetSavedJobsQuery,
  useGetAppliedJobIdsQuery,
  useGetMyApplicationsQuery,
  useToggleSaveJobMutation,
  useApplyToJobMutation,
} = jobsApi;
