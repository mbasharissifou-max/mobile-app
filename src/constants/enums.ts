// src/constants/enums.ts
export enum UserRole {
  MILITARY = "military_family",   // was "military"
  LANDLORD = "landlord",
  PARTNER = "base_partner",
  SERVICE_PROVIDER = "service_provider",
}
export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
  WARNING = 'warning',
}

export enum PropertyBadge {
  VERIFIED = 'verified',
  MILITARY_FRIENDLY = 'military_friendly',
  AVAILABLE = 'available',
}

export enum NotificationType {
  LANDLORD_REPLY = 'landlord_reply',
  PROPERTY_VERIFIED = 'property_verified',
  PCS_REMINDER = 'pcs_reminder',
  UTILITY_SETUP = 'utility_setup',
  JOB_POSTED = 'job_posted',
  BAH_UPDATED = 'bah_updated',
  AI_SUMMARY = 'ai_summary',
  SCHOOL_INFO = 'school_info',
  NEW_LISTING = 'new_listing',
}