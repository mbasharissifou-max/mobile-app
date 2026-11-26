// Real data for the military property screens.
// GET /properties (public, approved + available), GET /properties/:id,
// POST /properties/:id/inquiries (= "Apply Now"), GET /properties/applied/ids,
// POST /properties/:id/reviews, POST /reports.
// Saved ids + the save toggle live in homeApi so the home screen and these
// screens always agree (one cache, one set of tags).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiPropertyFull {
  id: string;
  landlordId: string;
  landlord?: {
    id: string;
    name: string;
    phone?: string | null;
    avatarUrl?: string | null;
    idVerified: boolean;
  } | null;
  code: string;
  title: string;
  description?: string | null;
  propertyType: string;
  listingStatus: string;
  approvalStatus: string;
  address: string;
  city: string;
  state: string;
  zip?: string | null;
  lat?: number | string | null;
  lng?: number | string | null;
    nearestInstallation?: { id: string; name: string; gpsCoordinates?: string | null } | null;
  electricityProvider?: { id: string; displayName: string } | null;
    gasProvider?: { id: string; displayName: string } | null;
  waterProvider?: { id: string; displayName: string } | null;
  internetProvider?: { id: string; displayName: string } | null;
  /** Money is stored in integer cents. */
  baseRent: number;
  gasEstimate: number;
  hoa: number;
  deposit: number;
  militaryDiscountPct?: number | string | null;
  beds: number;
  baths: number | string;
  sqft?: number | null;
  parking?: string | null;
  laundry?: string | null;
  leaseTerm?: string | null;
  leaseMonths?: number | null;
  availableFrom?: string | null;
  petFriendly: boolean;
  furnished: boolean;
  images?: { id: string; url: string; sortOrder: number }[];
  amenities?: { amenity: string }[];
  reviews?: {
    id: string;
    rating: number;
    body?: string | null;
    createdAt: string;
    reviewer?: { name: string; avatarUrl?: string | null } | null;
  }[];
}

export interface ApiPage<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface BrowseArgs {
  page?: number;
  pageSize?: number;
  /** Server-side filters (GET /properties). */
  search?: string;
  city?: string;
  minRent?: number;
  maxRent?: number;
  beds?: number;
  petFriendly?: boolean;
  furnished?: boolean;
  nearestInstallationId?: string;
}

export interface InquiryArgs {
  propertyId: string;
  moveInDate?: string;
  budgetMin?: number;
  budgetMax?: number;
  familySize?: number;
  message?: string;
  phone?: string;
}

export type ApplicationStatus = 'new' | 'accepted' | 'rejected' | 'withdrawn';

export interface ApiApplication {
  id: string;
  propertyId: string;
  status: ApplicationStatus;
  moveInDate?: string | null;
  familySize?: number | null;
  message?: string | null;
  phone?: string | null;
  conversationId?: string | null;
  submittedAt: string;
  property: {
    id: string;
    title: string;
    city: string;
    state: string;
    baseRent: number;
    listingStatus: string;
    images: { url: string }[];
  } | null;
}

export interface ReportArgs {
  propertyId: string;
  description: string;
}

export const propertiesApi = createApi({
  reducerPath: 'propertiesApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['PropertyList', 'PropertyDetail', 'AppliedPropertyIds', 'MyApplications'],
  endpoints: (builder) => ({
    browseProperties: builder.query<ApiPage<ApiPropertyFull>, BrowseArgs | void>({
      query: (args) => ({
        url: '/properties',
        method: 'GET',
        params: { pageSize: 20, ...(args ?? {}) },
      }),
      providesTags: ['PropertyList'],
    }),
    getProperty: builder.query<ApiPropertyFull, string>({
      query: (id) => ({ url: `/properties/${id}`, method: 'GET' }),
      providesTags: (_r, _e, id) => [{ type: 'PropertyDetail', id }],
    }),
    // IDs of the listings this user has already applied to (an inquiry = an
    // application). Lets the detail screen show "Already applied".
    getAppliedPropertyIds: builder.query<string[], void>({
      query: () => ({ url: '/properties/applied/ids', method: 'GET' }),
      providesTags: ['AppliedPropertyIds'],
    }),
    createInquiry: builder.mutation<unknown, InquiryArgs>({
      query: ({ propertyId, ...body }) => ({
        url: `/properties/${propertyId}/inquiries`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['AppliedPropertyIds', 'MyApplications'],
    }),
    getMyApplications: builder.query<ApiApplication[], void>({
      query: () => ({ url: '/properties/applications/mine', method: 'GET' }),
      providesTags: ['MyApplications'],
    }),
    withdrawApplication: builder.mutation<unknown, string>({
      query: (inquiryId) => ({
        url: `/properties/applications/${inquiryId}/withdraw`,
        method: 'PATCH',
      }),
      invalidatesTags: ['AppliedPropertyIds', 'MyApplications'],
    }),
    createReview: builder.mutation<unknown, { propertyId: string; rating: number; body?: string }>({
      query: ({ propertyId, ...body }) => ({
        url: `/properties/${propertyId}/reviews`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_r, _e, a) => [{ type: 'PropertyDetail', id: a.propertyId }],
    }),
    reportProperty: builder.mutation<unknown, ReportArgs>({
      query: ({ propertyId, description }) => ({
        url: '/reports',
        method: 'POST',
        body: { targetType: 'property', targetId: propertyId, description },
      }),
    }),
  }),
});

export const {
  useBrowsePropertiesQuery,
  useGetPropertyQuery,
  useGetAppliedPropertyIdsQuery,
  useCreateInquiryMutation,
  useGetMyApplicationsQuery,
  useWithdrawApplicationMutation,
  useCreateReviewMutation,
  useReportPropertyMutation,
} = propertiesApi;
