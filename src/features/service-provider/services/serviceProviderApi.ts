import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';

export interface ServiceListing {
  id: string;
  providerId: string;
  title: string;
  description: string;
  category: 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';
  price: number;
  pricingType: 'hourly' | 'fixed' | 'custom_quote';
  location?: string;
  features?: string[];
  isActive: boolean;
  createdByAdmin: boolean;
  createdAt: string;
}

export interface ServiceBooking {
  id: string;
  listingId: string;
  providerId: string;
  customerId: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalAmount: number;
  platformFee: number;
  providerAmount: number;
  providerNetPayout?: number;
  commissionRate: number;
  paymentStatus: 'pending' | 'succeeded' | 'failed';
  scheduledDate?: string;
  notes?: string;
  contactPhone?: string;
  customerAddress?: string;
  customer?: { name: string; email: string; phone?: string };
  listing?: ServiceListing;
  createdAt: string;
}

export interface ServiceProviderProfile {
  id: string;
  userId: string;
  businessName: string;
  category: 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';
  description?: string;
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  city?: string;
  state?: string;
  serviceArea?: string;
  licenseNumber?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isTopPerforming: boolean;
  commissionRateOverride?: number | null;
  stripeAccountId?: string | null;
  stripeAccountStatus: string;
  totalEarnings: number;
  totalOrders: number;
}

export const serviceProviderApi = createApi({
  reducerPath: 'serviceProviderApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['ProviderProfile', 'ProviderListings', 'ProviderBookings'],
  endpoints: (builder) => ({
    getProviderProfile: builder.query<ServiceProviderProfile, void>({
      query: () => ({ url: '/service-provider/profile', method: 'GET' }),
      providesTags: ['ProviderProfile'],
    }),

    updateProviderProfile: builder.mutation<ServiceProviderProfile, Partial<ServiceProviderProfile>>({
      query: (body) => ({ url: '/service-provider/profile', method: 'PATCH', body }),
      invalidatesTags: ['ProviderProfile'],
    }),

    getMyListings: builder.query<ServiceListing[], void>({
      query: () => ({ url: '/service-provider/listings', method: 'GET' }),
      providesTags: ['ProviderListings'],
    }),

    createListing: builder.mutation<ServiceListing, Partial<ServiceListing>>({
      query: (body) => ({ url: '/service-provider/listings', method: 'POST', body }),
      invalidatesTags: ['ProviderListings'],
    }),

    updateListing: builder.mutation<ServiceListing, { id: string; dto: Partial<ServiceListing> }>({
      query: ({ id, dto }) => ({ url: `/service-provider/listings/${id}`, method: 'PUT', body: dto }),
      invalidatesTags: ['ProviderListings'],
    }),

    deleteListing: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/service-provider/listings/${id}`, method: 'DELETE' }),
      invalidatesTags: ['ProviderListings'],
    }),

    getMyBookings: builder.query<ServiceBooking[], void>({
      query: () => ({ url: '/service-provider/bookings', method: 'GET' }),
      providesTags: ['ProviderBookings'],
    }),

    updateBookingStatus: builder.mutation<ServiceBooking, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/service-provider/bookings/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['ProviderBookings'],
    }),
  }),
});

export const {
  useGetProviderProfileQuery,
  useUpdateProviderProfileMutation,
  useGetMyListingsQuery,
  useCreateListingMutation,
  useUpdateListingMutation,
  useDeleteListingMutation,
  useGetMyBookingsQuery,
  useUpdateBookingStatusMutation,
} = serviceProviderApi;
