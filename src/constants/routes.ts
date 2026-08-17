export const ROUTES = {
  AUTH: {
    LOGIN:
      '/(auth)/login' as const,

    SIGN_UP:
      '/(auth)/sign-up' as const,

    FORGOT_PASSWORD:
      '/(auth)/forgot-password' as const,

    VERIFY_OTP:
      '/(auth)/verify-otp' as const,

    CREATE_PASSWORD:
      '/(auth)/create-password' as const,

    ROLE_SELECTION:
      '/(auth)/role-selection' as const,

    LOCATION_INFO:
      '/(auth)/location-info' as const,

    /*
     * NEW:
     * Landlord / Property Manager
     * Step 2
     */
    LANDLORD_VERIFICATION:
      '/(auth)/landlord-verification' as const,

    SUCCESS:
      '/(auth)/success' as const,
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
      '/(military)/settings' as const,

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
    '/(landlord)/add-property' as const,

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

  BUSINESS_PROFILE:
    '/(landlord)/business-profile' as const,
},

  PARTNER: {
    HOME:
      '/(partner)' as const,

    INSTALLATION:
      '/(partner)/installation' as const,

    EVENTS:
      '/(partner)/events' as const,

    EVENT_DETAILS:
      (id: string) =>
        `/(partner)/events/${id}` as const,

    CREATE_EVENT:
      '/(partner)/create-event' as const,

    RESOURCES:
      '/(partner)/resources' as const,

    RESOURCE_DETAILS:
      (id: string) =>
        `/(partner)/resources/${id}` as const,

    CREATE_RESOURCE:
      '/(partner)/create-resource' as const,

    JOBS:
      '/(partner)/jobs' as const,

    CREATE_JOB:
      '/(partner)/create-job' as const,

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
  },
} as const;