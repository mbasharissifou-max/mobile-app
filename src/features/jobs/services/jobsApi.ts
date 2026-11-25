// src/features/jobs/services/jobsApi.ts
//
// RTK Query slice for the military job flow:
//   /job-listings   (browse / detail / save / apply)
// Job listings are created and managed by admins in the dashboard.
//
// Responses are already unwrapped from the backend envelope by `apiBaseQuery`
// (see src/store/baseQuery.ts), so the types below describe the inner `data`.

import { createApi } from '@reduxjs/toolkit/query/react';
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
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiMyApplication {
  id: string;
  status: ApiApplicationStatus;
  appliedAt: string;
  job: ApiJobListing;
}

/* ------------------------------------------------------------------ */
/* Request args                                                         */
/* ------------------------------------------------------------------ */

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
    'BrowseJobs',
    'JobDetail',
    'SavedJobIds',
    'SavedJobs',
    'AppliedJobIds',
  ],
  endpoints: (builder) => ({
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
      invalidatesTags: ['AppliedJobIds'],
    }),
  }),
});

export const {
  useBrowseJobsQuery,
  useGetJobQuery,
  useGetSavedJobIdsQuery,
  useGetSavedJobsQuery,
  useGetAppliedJobIdsQuery,
  useGetMyApplicationsQuery,
  useToggleSaveJobMutation,
  useApplyToJobMutation,
} = jobsApi;
