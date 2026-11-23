export const ROUTES = {
AUTH: {
  LOGIN: '/(auth)/login' as const,
  SIGN_UP: '/(auth)/sign-up' as const,
  FORGOT_PASSWORD: '/(auth)/forgot-password' as const,
  VERIFY_OTP: '/(auth)/verify-otp' as const,
  CREATE_PASSWORD: '/(auth)/create-password' as const,
  ROLE_SELECTION: '/(auth)/role-selection' as const,
  LOCATION_INFO: '/(auth)/location-info' as const,
  LANDLORD_VERIFICATION: '/(auth)/landlord-verification' as const,
  SERVICE_PROVIDER_SETUP: '/(auth)/service-provider-setup' as const,
  PARTNER_SETUP: '/(auth)/partner-setup' as const,
  SUCCESS: '/(auth)/success' as const,
},

  ONBOARDING: {
    ROOT:
      '/(onboarding)' as const,

    WELCOME:
      '/(onboarding)/welcome' as const,
  },

  MILITARY: {
    HOME:
      '/(military)' as const,

    PROPERTIES:
      '/(military)/pcs' as const,

    PROPERTY_DETAILS:
      (id: string) =>
        `/(military)/pcs/${id}` as const,

    SAVED:
      '/(military)/saved' as const,

    BAH:
      '/(military)/bah' as const,

    JOBS:
      '/(military)/jobs' as const,

    JOB_DETAILS:
      (id: string) =>
        `/(military)/jobs/${id}` as const,

    MESSAGES:
      '/(military)/messages' as const,

    CHAT:
      (id: string) =>
        `/(military)/messages/${id}` as const,

    NOTIFICATIONS:
      '/(military)/notifications' as const,

    PROFILE:
      '/(military)/profile' as const,

    EDIT_PROFILE:
      '/(military)/profile/edit' as const,

    SETTINGS:
      '/(military)/profile/settings' as const,

    AI:
      '/(military)/ai' as const,

    RESOURCES:
      '/(military)/resources' as const,

    RESOURCE_DETAILS:
      (id: string) =>
        `/(military)/resources/${id}` as const,

    UTILITIES:
      '/(military)/utilities' as const,

    UTILITY_CATEGORY:
      (category: string) =>
        `/(military)/utilities/${category}` as const,

    SERVICES:
      '/(military)/services' as const,

    SERVICE_DETAILS:
      (id: string) =>
        `/(military)/services/${id}` as const,

    SERVICE_PROVIDER_DETAILS:
      (id: string) =>
        `/(military)/services/provider/${id}` as const,
  },

LANDLORD: {
  HOME:
    '/(landlord)' as const,

  PROPERTIES:
    '/(landlord)/properties' as const,

  PROPERTY_DETAILS:
    (id: string) =>
      `/(landlord)/properties/${id}` as const,

ADD_PROPERTY:
  '/(landlord)/properties/add-property' as const,
  INQUIRIES:
    '/(landlord)/inquiries' as const,

  INQUIRY_CHAT:
    (id: string) =>
      `/(landlord)/inquiries/chat/${id}` as const,

  ANALYTICS:
    '/(landlord)/analytics' as const,

  VERIFICATION:
    '/(landlord)/verification' as const,

  MESSAGES:
    '/(landlord)/messages' as const,

  CHAT:
    (id: string) =>
      `/(landlord)/messages/${id}` as const,

  NOTIFICATIONS:
    '/(landlord)/notifications' as const,

  PROFILE:
    '/(landlord)/profile' as const,

  SETTINGS_HUB:
    '/(landlord)/profile/settings-hub' as const,

  EDIT_PROFILE:
    '/(landlord)/profile/edit' as const,

  CHANGE_PASSWORD:
    '/(landlord)/profile/change-password' as const,

  MEMBERSHIP:
    '/(landlord)/profile/membership' as const,

   BUSINESS_PROFILE:
    '/(landlord)/profile/businessProfile' as const,
},

  SERVICE_PROVIDER: {
    HOME: '/(service-provider)' as const,
    LISTINGS: '/(service-provider)/listings' as const,
    CREATE_LISTING: '/(service-provider)/listings/create' as const,
    LISTING_DETAILS: (id: string) => `/(service-provider)/listings/${id}` as const,
    BOOKINGS: '/(service-provider)/bookings' as const,
    MESSAGES: '/(service-provider)/messages' as const,
    CHAT: (id: string) => `/(service-provider)/messages/${id}` as const,
    NOTIFICATIONS: '/(service-provider)/notifications' as const,
    PROFILE: '/(service-provider)/profile' as const,
    EDIT_PROFILE: '/(service-provider)/profile/edit' as const,
    PAYOUTS: '/(service-provider)/profile/payouts' as const,
  },

  PARTNER: {
    HOME:
      '/(partner)' as const,

    INSTALLATION:
  '/(partner)/profile/installation' as const,

    EVENTS:
      '/(partner)/events' as const,

    EVENT_DETAILS:
      (id: string) =>
        `/(partner)/events/${id}` as const,

CREATE_EVENT:
  '/(partner)/events/create' as const,

    RESOURCES:
      '/(partner)/resources' as const,

    RESOURCE_DETAILS:
      (id: string) =>
        `/(partner)/resources/${id}` as const,

CREATE_RESOURCE:
  '/(partner)/resources/create' as const,

    JOBS:
      '/(partner)/jobs' as const,

    CREATE_JOB:
  '/(partner)/jobs/create' as const,

    REPORTS:
      '/(partner)/reports' as const,

    REPORT_DETAILS:
      (id: string) =>
        `/(partner)/reports/${id}` as const,

    MESSAGES:
      '/(partner)/messages' as const,

    CHAT:
      (id: string) =>
        `/(partner)/messages/${id}` as const,

    NOTIFICATIONS:
      '/(partner)/notifications' as const,

    PROFILE:
      '/(partner)/profile' as const,

    SETTINGS:
      '/(partner)/profile/settings' as const,

    SETTINGS_HUB:
      '/(partner)/profile/settings-hub' as const,

    EDIT_PROFILE:
      '/(partner)/profile/edit' as const,

    CHANGE_PASSWORD:
      '/(partner)/profile/change-password' as const,

    MEMBERSHIP:
      '/(partner)/profile/membership' as const,
  },
} as const;