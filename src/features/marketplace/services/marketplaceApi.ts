import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';
import type {
  ServiceListing,
  ServiceBooking,
  ServiceProviderProfile,
} from '../../service-provider/services/serviceProviderApi';

export interface BookingResponse {
  booking: ServiceBooking;
  clientSecret: string;
  paymentIntentId: string;
  calculation: {
    totalAmount: number;
    commissionRate: number;
    platformFee: number;
    providerAmount: number;
  };
}

export const marketplaceApi = createApi({
  reducerPath: 'marketplaceApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['MarketplaceServices', 'MyServiceBookings'],
  endpoints: (builder) => ({
    getServices: builder.query<
      (ServiceListing & { provider: ServiceProviderProfile })[],
      { category?: string; search?: string }
    >({
      query: (params) => ({
        url: '/marketplace/services',
        method: 'GET',
        params,
      }),
      providesTags: ['MarketplaceServices'],
    }),

    getServiceById: builder.query<
      ServiceListing & { provider: ServiceProviderProfile },
      string
    >({
      query: (id) => ({ url: `/marketplace/services/${id}`, method: 'GET' }),
    }),

    getProviderById: builder.query<ServiceProviderProfile, string>({
      query: (id) => ({ url: `/marketplace/providers/${id}`, method: 'GET' }),
    }),

    bookService: builder.mutation<
      BookingResponse,
      {
        listingId: string;
        dto: {
          scheduledDate?: string;
          notes?: string;
          contactPhone?: string;
          customerAddress?: string;
        };
      }
    >({
      query: ({ listingId, dto }) => ({
        url: `/marketplace/services/${listingId}/book`,
        method: 'POST',
        body: dto,
      }),
      invalidatesTags: ['MyServiceBookings'],
    }),

    confirmBookingPayment: builder.mutation<
      ServiceBooking,
      {
        bookingId: string;
        paymentIntentId?: string;
        paymentMethodId?: string;
        card?: {
          number: string;
          expMonth: number;
          expYear: number;
          cvc: string;
          name?: string;
          postalCode?: string;
        };
      }
    >({
      query: ({ bookingId, ...body }) => ({
        url: `/marketplace/bookings/${bookingId}/confirm-payment`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['MyServiceBookings'],
    }),

    getMyServiceBookings: builder.query<ServiceBooking[], void>({
      query: () => ({ url: '/marketplace/my-bookings', method: 'GET' }),
      providesTags: ['MyServiceBookings'],
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetServiceByIdQuery,
  useGetProviderByIdQuery,
  useBookServiceMutation,
  useConfirmBookingPaymentMutation,
  useGetMyServiceBookingsQuery,
} = marketplaceApi;
