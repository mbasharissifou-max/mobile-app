import { combineReducers, configureStore, type UnknownAction } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from '../features/auth/services/authApi';
import { messagingApi } from '@/features/messaging/services/messagingApi';
import { homeApi } from '@/features/military/home/services/homeApi'; // STEP 1: add
import { pcsApi } from '@/features/military/pcs/services/pcsApi'; // PCS tab: task/move mutations
import { jobsApi } from '@/features/jobs/services/jobsApi'; // Jobs: military
import { propertiesApi } from '@/features/military/properties/services/propertiesApi'; // Military properties
import { notificationsApi } from '@/features/notifications/notificationsApi'; // Notifications (all roles)
import { aiChatApi } from '@/features/military/ai/services/aiChatApi'; // Military AI assistant
import { cmsApi } from '@/features/cms/cmsApi'; // Dashboard-managed content (FAQ, Terms, Privacy)
import { utilityApi } from '@/features/military/utilities/services/utilityApi'; // Military utilities
import { profileApi } from '@/features/military/profile/services/profileApi'; // Profile details
import { landlordPropertiesApi } from '@/features/landlord/properties/services/landlordPropertiesApi'; // Landlord properties
import { landlordInquiriesApi } from '@/features/landlord/inquiries/services/inquiriesApi'; // Landlord inquiries
import { landlordVerificationApi } from '@/features/landlord/verification/services/verificationApi'; // Landlord verification
import { landlordAnalyticsApi } from '@/features/landlord/analytics/services/analyticsApi'; // Landlord analytics
import { landlordProfileApi } from '@/features/landlord/profile/services/landlordProfileApi'; // Landlord profile
import { militaryEventsApi } from '@/features/military/events/services/militaryEventsApi'; // Military events
import { bahApi } from '@/features/military/bah/services/bahApi'; // Military BAH
import { resourcesApi } from '@/features/military/resources/services/resourcesApi'; // Military resources
import { installationsApi } from '@/features/military/destination/installationsApi'; // Installations (destination picker)
import { serviceProviderApi } from '@/features/service-provider/services/serviceProviderApi';
import { announcementsApi } from '@/features/announcements/announcementsApi'; // Announcements (all roles)
import { marketplaceApi } from '@/features/marketplace/services/marketplaceApi';

/** Dispatched on logout: wipes every cached API response, so the next
 * account on this device never sees the previous user's data. */
export const RESET_STORE = 'app/resetStore';

const appReducer = combineReducers({
    [authApi.reducerPath]: authApi.reducer,
    [messagingApi.reducerPath]: messagingApi.reducer, // add
    [homeApi.reducerPath]: homeApi.reducer, // STEP 1: add
    [pcsApi.reducerPath]: pcsApi.reducer, // PCS tab
    [jobsApi.reducerPath]: jobsApi.reducer, // Jobs
    [propertiesApi.reducerPath]: propertiesApi.reducer, // Military properties
    [resourcesApi.reducerPath]: resourcesApi.reducer, // Military resources
    [bahApi.reducerPath]: bahApi.reducer, // Military BAH
    [militaryEventsApi.reducerPath]: militaryEventsApi.reducer, // Military events
    [landlordProfileApi.reducerPath]: landlordProfileApi.reducer, // Landlord profile
    [landlordAnalyticsApi.reducerPath]: landlordAnalyticsApi.reducer, // Landlord analytics
    [landlordVerificationApi.reducerPath]: landlordVerificationApi.reducer, // Landlord verification
    [landlordInquiriesApi.reducerPath]: landlordInquiriesApi.reducer, // Landlord inquiries
    [landlordPropertiesApi.reducerPath]: landlordPropertiesApi.reducer, // Landlord properties
    [profileApi.reducerPath]: profileApi.reducer, // Profile details
    [utilityApi.reducerPath]: utilityApi.reducer, // Military utilities
    [cmsApi.reducerPath]: cmsApi.reducer, // CMS content
    [aiChatApi.reducerPath]: aiChatApi.reducer, // Military AI assistant
    [notificationsApi.reducerPath]: notificationsApi.reducer, // Notifications
    [installationsApi.reducerPath]: installationsApi.reducer,
    [serviceProviderApi.reducerPath]: serviceProviderApi.reducer,
    [marketplaceApi.reducerPath]: marketplaceApi.reducer,
    [announcementsApi.reducerPath]: announcementsApi.reducer,
  });

const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: UnknownAction,
) => appReducer(action.type === RESET_STORE ? undefined : state, action);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Dev-only checks; many RTK Query caches push them past the 32ms default.
      immutableCheck: { warnAfter: 128 },
      serializableCheck: { warnAfter: 128 },
    }).concat(
      authApi.middleware,
      messagingApi.middleware, // add messagingApi.middleware
      homeApi.middleware, // STEP 1: add
      pcsApi.middleware, // PCS tab
      jobsApi.middleware, // Jobs
      propertiesApi.middleware, // Military properties
      resourcesApi.middleware, // Military resources
      bahApi.middleware, // Military BAH
      militaryEventsApi.middleware, // Military events
      landlordProfileApi.middleware, // Landlord profile
      landlordAnalyticsApi.middleware, // Landlord analytics
      landlordVerificationApi.middleware, // Landlord verification
      landlordInquiriesApi.middleware, // Landlord inquiries
      landlordPropertiesApi.middleware, // Landlord properties
      profileApi.middleware, // Profile details
      utilityApi.middleware, // Military utilities
      cmsApi.middleware, // CMS content
      aiChatApi.middleware, // Military AI assistant
      notificationsApi.middleware, // Notifications
      installationsApi.middleware,
      serviceProviderApi.middleware,
      marketplaceApi.middleware,
      announcementsApi.middleware,
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
