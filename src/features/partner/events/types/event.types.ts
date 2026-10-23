export type EventStatus = 'Published' | 'Draft';
export type AttendeeStatus = 'Confirmed' | 'Pending' | 'Cancelled';
export type EventType = 'Events' | 'Announcements';
export type EventTimeframe = 'Upcoming' | 'Past';

export interface EventAttendee {
  id: string;
  name: string;
  status: AttendeeStatus;
}

export interface PartnerEvent {
  id: string;
  title: string;
  type: EventType;
  timeframe: EventTimeframe;
  status: EventStatus;
  date: string;    // "Aug 15, 2026"
  time: string;    // "10:00 AM – 4:00 PM"
  location: string;
  description: string;
  registeredCount: number;
  confirmedCount: number;
  pendingCount: number;
  image?: number;  // optional require()'d asset
  coverUrl?: string; // uploaded cover image
  maxParticipants?: number | null; // capacity (null = unlimited)
  attendees: EventAttendee[];
}
