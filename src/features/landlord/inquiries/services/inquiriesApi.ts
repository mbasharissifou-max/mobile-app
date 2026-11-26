// Landlord inquiries: GET /landlord/properties/inquiries,
// PATCH /landlord/properties/inquiries/:id/accept | reject.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiInquiry {
  id: string;
  propertyId: string;
  property?: { id: string; title: string } | null;
  militaryId: string;
  military?: { id: string; name: string } | null;
  conversationId?: string | null;
  moveInDate?: string | null;
  budgetMin?: number | null;
  budgetMax?: number | null;
  familySize?: number | null;
  message?: string | null;
  phone?: string | null;
  status: 'new' | 'accepted' | 'rejected' | 'withdrawn';
  submittedAt: string;
}

export const landlordInquiriesApi = createApi({
  reducerPath: 'landlordInquiriesApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Inquiries'],
  endpoints: (builder) => ({
    listMyInquiries: builder.query<ApiInquiry[], void>({
      query: () => ({ url: '/landlord/properties/inquiries', method: 'GET' }),
      providesTags: ['Inquiries'],
    }),
    acceptInquiry: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/landlord/properties/inquiries/${id}/accept`, method: 'PATCH' }),
      invalidatesTags: ['Inquiries'],
    }),
    rejectInquiry: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/landlord/properties/inquiries/${id}/reject`, method: 'PATCH' }),
      invalidatesTags: ['Inquiries'],
    }),
  }),
});

export const { useListMyInquiriesQuery, useAcceptInquiryMutation, useRejectInquiryMutation } =
  landlordInquiriesApi;