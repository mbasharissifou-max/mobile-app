// Landlord analytics: GET /landlord/properties/analytics
// One call returns headline stats, a 6-month trend, the occupancy split and
// the top performing listings (all computed server-side).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiAnalytics {
  summary: {
    totalListings: number;
    newListingsThisMonth: number;
    activeListings: number;
    occupiedListings: number;
    pendingListings: number;
    occupancyRate: number;
    monthlyRevenue: number; // dollars
    revenueChangePct: number;
    totalViews: number;
    totalInquiries: number;
  };
  monthly: { month: string; label: string; views: number; inquiries: number; revenue: number }[];
  occupancy: { occupied: number; available: number; other: number };
  topProperties: { id: string; title: string; views: number; inquiries: number; revenue: number }[];
}

export const landlordAnalyticsApi = createApi({
  reducerPath: 'landlordAnalyticsApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Analytics'],
  endpoints: (builder) => ({
    getLandlordAnalytics: builder.query<ApiAnalytics, void>({
      query: () => ({ url: '/landlord/properties/analytics', method: 'GET' }),
      providesTags: ['Analytics'],
    }),
  }),
});

export const { useGetLandlordAnalyticsQuery } = landlordAnalyticsApi;
