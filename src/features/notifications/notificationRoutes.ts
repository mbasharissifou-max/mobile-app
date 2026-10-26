// Maps a notification to the screen that holds its source, using the deep-link
// ids the backend attaches in `notification.data`. Returns null when there is
// nothing sensible to open (the caller then just marks it as read).

import type { ApiNotification } from './notificationsApi';

type Route = string | null;

/** Landlord flow: inquiry → inquiries, property → that property, etc. */
export function landlordNotificationRoute(n: Pick<ApiNotification, 'type' | 'data'>): Route {
  const d = n.data ?? {};
  switch (n.type) {
    case 'inquiry':
      return '/(landlord)/inquiries';
    case 'property':
      return d.propertyId ? `/(landlord)/properties/${d.propertyId}` : '/(landlord)/properties';
    case 'verification':
      return '/(landlord)/verification';
    case 'message':
      return d.conversationId ? `/(landlord)/messages/${d.conversationId}` : '/(landlord)/messages';
    case 'payment':
      return '/(landlord)/analytics';
    default:
      return null;
  }
}

/** Base partner flow: reports, event registrations, job reviews, chat. */
export function partnerNotificationRoute(n: Pick<ApiNotification, 'type' | 'data'>): Route {
  const d = n.data ?? {};
  switch (n.type) {
    case 'report':
      return d.reportId ? `/(partner)/reports/${d.reportId}` : '/(partner)/reports';
    case 'event':
      return d.eventId ? `/(partner)/events/${d.eventId}` : '/(partner)/events';
    case 'job':
    case 'job_posted':
      return '/(partner)/jobs';
    case 'message':
      return d.conversationId ? `/(partner)/messages/${d.conversationId}` : '/(partner)/messages';
    default:
      return null;
  }
}

/** Military flow. */
export function militaryNotificationRoute(n: Pick<ApiNotification, 'type' | 'data'>): Route {
  const d = n.data ?? {};
  switch (n.type) {
    case 'inquiry':
    case 'landlord_reply':
      if (d.conversationId) return `/(military)/messages/${d.conversationId}`;
      return d.propertyId
        ? `/(military)/properties/property-detail/${d.propertyId}`
        : '/(military)/properties';
    case 'message':
      return d.conversationId ? `/(military)/messages/${d.conversationId}` : '/(military)/messages';
    case 'property':
    case 'property_verified':
    case 'new_listing':
      return d.propertyId
        ? `/(military)/properties/property-detail/${d.propertyId}`
        : '/(military)/properties';
    case 'job':
    case 'job_posted':
      return d.jobId ? `/(military)/jobs/${d.jobId}` : '/(military)/jobs';
    case 'event':
      return d.eventId ? `/(military)/events/${d.eventId}` : '/(military)/events';
    case 'pcs_reminder':
      return '/(military)/pcs';
    case 'utility_setup':
      return '/(military)/utilities';
    case 'bah_updated':
      return '/(military)/bah';
    case 'ai_summary':
      return '/(military)/ai';
    case 'school_info':
    case 'resource':
      return '/(military)/resources';
    default:
      return null;
  }
}
