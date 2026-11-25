import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';

export type ServiceCategory = 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';
export type PricingType = 'hourly' | 'fixed' | 'custom_quote';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'refunded';
export type PaymentStatus =
  | 'pending'
  | 'succeeded'
  | 'failed'
  | 'transferred'
  | 'partially_refunded'
  | 'refunded'
  | 'disputed';

/** A provider as families see it (no account data). */
export interface PublicProvider {
  id: string;
  /** The provider's user id: used to open a chat with them. */
  userId: string;
  businessName: string;
  category: ServiceCategory;
  description: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  website: string | null;
  city: string | null;
  state: string | null;
  avatarUrl: string | null;
  coverImageUrl: string | null;
  /** null until the provider has reviews. */
  rating: number | null;
  reviewCount: number;
  isVerified: boolean;
}

export interface MarketplaceListing {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
  pricingType: PricingType;
  images: string[];
  location: string | null;
  features: string[];
  createdAt: string;
  provider: PublicProvider | null;
}

export interface MarketplaceConfig {
  enabled: boolean;
  publishableKey: string | null;
  autoReleaseDays: number;
  freeCancelHours: number;
  maxHours: number;
}

/** A booking as the family sees it. */
export interface CustomerBooking {
  id: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  quantity: number;
  unitPrice: number | null;
  totalAmount: number;
  refundedAmount: number;
  refundable: number;
  scheduledDate: string | null;
  notes: string | null;
  paidAt: string | null;
  completedAt: string | null;
  releasedAt: string | null;
  autoReleaseAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  createdAt: string;
  canCancel: boolean;
  canConfirmComplete: boolean;
  freeCancelUntil: string | null;
  listing: {
    id: string;
    title: string;
    category: ServiceCategory;
    pricingType: PricingType;
    images: string[];
  } | null;
  provider: {
    id: string;
    userId: string;
    businessName: string;
    avatarUrl: string | null;
    contactPhone: string | null;
  } | null;
}

export interface CreateBookingInput {
  scheduledDate?: string;
  quantity?: number;
  notes?: string;
  contactPhone?: string;
  customerAddress?: string;
}

export interface CreateBookingResponse {
  booking: CustomerBooking;
  payment: { clientSecret: string; publishableKey: string };
}

export const marketplaceApi = createApi({
  reducerPath: 'marketplaceApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['MarketplaceServices', 'MyServiceBookings'],
  endpoints: (builder) => ({
    getMarketplaceConfig: builder.query<MarketplaceConfig, void>({
      query: () => ({ url: '/marketplace/config', method: 'GET' }),
    }),

    getServices: builder.query<MarketplaceListing[], { category?: string; search?: string }>({
      query: (params) => ({ url: '/marketplace/services', method: 'GET', params }),
      providesTags: ['MarketplaceServices'],
    }),

    getServiceById: builder.query<MarketplaceListing, string>({
      query: (id) => ({ url: `/marketplace/services/${id}`, method: 'GET' }),
    }),

    getProviderById: builder.query<PublicProvider & { listings: MarketplaceListing[] }, string>({
      query: (id) => ({ url: `/marketplace/providers/${id}`, method: 'GET' }),
    }),

    /** Creates the booking and a Stripe payment; show the payment sheet with the client secret. */
    bookService: builder.mutation<CreateBookingResponse, { listingId: string; dto: CreateBookingInput }>({
      query: ({ listingId, dto }) => ({
        url: `/marketplace/services/${listingId}/book`,
        method: 'POST',
        body: dto,
      }),
      invalidatesTags: ['MyServiceBookings'],
    }),

    /** After the payment sheet closes: the server confirms the payment with Stripe. */
    syncBookingPayment: builder.mutation<CustomerBooking, string>({
      query: (id) => ({ url: `/marketplace/bookings/${id}/sync-payment`, method: 'POST' }),
      invalidatesTags: ['MyServiceBookings'],
    }),

    getMyServiceBookings: builder.query<CustomerBooking[], void>({
      query: () => ({ url: '/marketplace/my-bookings', method: 'GET' }),
      providesTags: ['MyServiceBookings'],
    }),

    getMyServiceBooking: builder.query<CustomerBooking, string>({
      query: (id) => ({ url: `/marketplace/bookings/${id}`, method: 'GET' }),
      providesTags: ['MyServiceBookings'],
    }),

    cancelServiceBooking: builder.mutation<CustomerBooking, { id: string; reason?: string }>({
      query: ({ id, reason }) => ({
        url: `/marketplace/bookings/${id}/cancel`,
        method: 'POST',
        body: reason ? { reason } : {},
      }),
      invalidatesTags: ['MyServiceBookings'],
    }),

    confirmServiceComplete: builder.mutation<CustomerBooking, string>({
      query: (id) => ({ url: `/marketplace/bookings/${id}/confirm-complete`, method: 'POST' }),
      invalidatesTags: ['MyServiceBookings'],
    }),
  }),
});

export const {
  useGetMarketplaceConfigQuery,
  useGetServicesQuery,
  useGetServiceByIdQuery,
  useGetProviderByIdQuery,
  useBookServiceMutation,
  useSyncBookingPaymentMutation,
  useGetMyServiceBookingsQuery,
  useGetMyServiceBookingQuery,
  useCancelServiceBookingMutation,
  useConfirmServiceCompleteMutation,
} = marketplaceApi;
