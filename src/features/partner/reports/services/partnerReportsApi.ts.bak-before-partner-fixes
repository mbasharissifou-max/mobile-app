// Partner reports (about listings near the partner's base):
// GET /partner/reports-overview, GET /partner/reports-overview/:id,
// PATCH /partner/reports/:id/resolve, POST /partner/reports/:id/response.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiReport {
  id: string;
  reporter?: { name: string } | null;
  targetType: string;
  targetId?: string | null;
  priority: 'low' | 'normal' | 'high';
  status: 'pending' | 'resolved';
  description: string;
  createdAt: string;
  property?: { id: string; title: string; address: string; city: string; state: string } | null;
  timeline?: { id: string; title: string; actor: string; occurredAt: string }[];
}

export const partnerReportsApi = createApi({
  reducerPath: 'partnerReportsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PartnerReports'],
  endpoints: (builder) => ({
    listPartnerReports: builder.query<{ items: ApiReport[] }, void>({
      query: () => ({ url: '/partner/reports-overview', method: 'GET', params: { pageSize: 100 } }),
      providesTags: ['PartnerReports'],
    }),
    getPartnerReport: builder.query<ApiReport, string>({
      query: (id) => ({ url: `/partner/reports-overview/${id}`, method: 'GET' }),
      providesTags: ['PartnerReports'],
    }),
    resolvePartnerReport: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/partner/reports/${id}/resolve`, method: 'PATCH' }),
      invalidatesTags: ['PartnerReports'],
    }),
    respondToReport: builder.mutation<unknown, { id: string; message: string }>({
      query: ({ id, message }) => ({ url: `/partner/reports/${id}/response`, method: 'POST', body: { message } }),
      invalidatesTags: ['PartnerReports'],
    }),
  }),
});

export const {
  useListPartnerReportsQuery,
  useGetPartnerReportQuery,
  useResolvePartnerReportMutation,
  useRespondToReportMutation,
} = partnerReportsApi;
