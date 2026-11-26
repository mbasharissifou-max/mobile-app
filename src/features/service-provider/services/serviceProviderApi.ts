import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';
import type {
  BookingStatus,
  PaymentStatus,
  PricingType,
  ServiceCategory,
} from '../../marketplace/services/marketplaceApi';

export interface ServiceListing {
  id: string;
  providerId: string;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
  pricingType: PricingType;
  location?: string;
  features?: string[];
  images?: string[];
  isActive: boolean;
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string | null;
  createdByAdmin: boolean;
  createdAt: string;
}

export type ListingInput = Pick<ServiceListing, 'title' | 'description' | 'category' | 'price'> &
  Partial<Pick<ServiceListing, 'pricingType' | 'location' | 'features' | 'images' | 'isActive'>>;

/** A booking as the provider sees it (only paid ones). */
export interface ProviderBooking {
  id: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  quantity: number;
  unitPrice: number | null;
  totalAmount: number;
  refundedAmount: number;
  /** What the provider receives after HouseOps' commission and any refunds. */
  providerAmount: number;
  platformFee: number;
  commissionRate: number;
  scheduledDate: string | null;
  notes: string | null;
  contactPhone: string | null;
  customerAddress: string | null;
  paidAt: string | null;
  completedAt: string | null;
  releasedAt: string | null;
  autoReleaseAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  createdAt: string;
  canComplete: boolean;
  canDecline: boolean;
  listing: { id: string; title: string; category: ServiceCategory; pricingType: PricingType } | null;
  customer: { id: string; name: string; avatarUrl: string | null } | null;
}

export interface ServiceProviderProfile {
  id: string;
  userId: string;
  businessName: string;
  category: ServiceCategory;
  description?: string;
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  avatarUrl?: string;
  coverImageUrl?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isTopPerforming: boolean;
  stripeAccountStatus: PayoutSetupStatus;
  /** Families can see and book this provider (verified + payouts set up). */
  bookable: boolean;
  listings?: ServiceListing[];
}

export type ProfileInput = Partial<
  Pick<
    ServiceProviderProfile,
    | 'businessName'
    | 'category'
    | 'description'
    | 'contactPhone'
    | 'contactEmail'
    | 'website'
    | 'address'
    | 'city'
    | 'state'
    | 'zip'
    | 'avatarUrl'
    | 'coverImageUrl'
  >
>;

export type PayoutSetupStatus = 'none' | 'onboarding' | 'active' | 'restricted';

export interface PayoutsInfo {
  setup: {
    status: PayoutSetupStatus;
    hasAccount: boolean;
    payoutsEnabled: boolean;
    requirementsDue: string[];
    isVerified: boolean;
    bookable: boolean;
  };
  earnings: {
    held: number;
    paidOut: number;
    completedJobs: number;
    autoReleaseDays: number;
  };
}

export const serviceProviderApi = createApi({
  reducerPath: 'serviceProviderApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['ProviderProfile', 'ProviderListings', 'ProviderBookings', 'ProviderPayouts'],
  endpoints: (builder) => ({
    getProviderProfile: builder.query<ServiceProviderProfile, void>({
      query: () => ({ url: '/service-provider/profile', method: 'GET' }),
      providesTags: ['ProviderProfile'],
    }),

    updateProviderProfile: builder.mutation<ServiceProviderProfile, ProfileInput>({
      query: (body) => ({ url: '/service-provider/profile', method: 'PATCH', body }),
      invalidatesTags: ['ProviderProfile'],
    }),

    getMyListings: builder.query<ServiceListing[], void>({
      query: () => ({ url: '/service-provider/listings', method: 'GET' }),
      providesTags: ['ProviderListings'],
    }),

    createListing: builder.mutation<ServiceListing, ListingInput>({
      query: (body) => ({ url: '/service-provider/listings', method: 'POST', body }),
      invalidatesTags: ['ProviderListings'],
    }),

    updateListing: builder.mutation<ServiceListing, { id: string; dto: Partial<ListingInput> }>({
      query: ({ id, dto }) => ({ url: `/service-provider/listings/${id}`, method: 'PUT', body: dto }),
      invalidatesTags: ['ProviderListings'],
    }),

    deleteListing: builder.mutation<{ success: boolean; deactivated: boolean }, string>({
      query: (id) => ({ url: `/service-provider/listings/${id}`, method: 'DELETE' }),
      invalidatesTags: ['ProviderListings'],
    }),

    getMyBookings: builder.query<ProviderBooking[], void>({
      query: () => ({ url: '/service-provider/bookings', method: 'GET' }),
      providesTags: ['ProviderBookings'],
    }),

    /** Job done: the family is asked to confirm, payout follows. */
    completeBooking: builder.mutation<ProviderBooking, string>({
      query: (id) => ({ url: `/service-provider/bookings/${id}/complete`, method: 'POST' }),
      invalidatesTags: ['ProviderBookings', 'ProviderPayouts'],
    }),

    /** Can't do it: the family gets a full refund. */
    declineBooking: builder.mutation<ProviderBooking, { id: string; reason?: string }>({
      query: ({ id, reason }) => ({
        url: `/service-provider/bookings/${id}/decline`,
        method: 'POST',
        body: reason ? { reason } : {},
      }),
      invalidatesTags: ['ProviderBookings', 'ProviderPayouts'],
    }),

    getPayouts: builder.query<PayoutsInfo, void>({
      query: () => ({ url: '/service-provider/payouts', method: 'GET' }),
      providesTags: ['ProviderPayouts'],
    }),

    createPayoutOnboardingLink: builder.mutation<{ url: string }, void>({
      query: () => ({ url: '/service-provider/payouts/onboarding-link', method: 'POST' }),
    }),

    createPayoutDashboardLink: builder.mutation<{ url: string }, void>({
      query: () => ({ url: '/service-provider/payouts/dashboard-link', method: 'POST' }),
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
  useCompleteBookingMutation,
  useDeclineBookingMutation,
  useGetPayoutsQuery,
  useCreatePayoutOnboardingLinkMutation,
  useCreatePayoutDashboardLinkMutation,
} = serviceProviderApi;
