import type { AttendeeStatus, EventAttendee, PartnerEvent } from '../types/event.types';
import type { ApiPartnerEvent } from '../services/partnerEventsApi';

const dateLabel = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const timeLabel = (d: Date) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const ATTENDEE_LABEL: Record<string, AttendeeStatus> = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  cancelled: 'Cancelled',
};

export function mapEvent(e: ApiPartnerEvent): PartnerEvent {
  const start = new Date(e.startsAt);
  const end = e.endsAt ? new Date(e.endsAt) : null;
  const attendees: EventAttendee[] = (e.attendees ?? []).map((a) => ({
    id: a.id,
    name: a.user?.name ?? 'Attendee',
    status: ATTENDEE_LABEL[a.status] ?? 'Pending',
  }));
  const active = attendees.filter((a) => a.status !== 'Cancelled');
  return {
    id: e.id,
    title: e.title,
    type: e.type === 'announcement' ? 'Announcements' : 'Events',
    timeframe: (end ?? start).getTime() < Date.now() ? 'Past' : 'Upcoming',
    status: e.status === 'published' ? 'Published' : 'Draft',
    date: dateLabel(start),
    time: end ? `${timeLabel(start)} – ${timeLabel(end)}` : timeLabel(start),
    location: e.location ?? '',
    description: e.description ?? '',
    coverUrl: e.coverImageUrl || undefined,
    maxParticipants: e.maxParticipants ?? null,
    registeredCount: active.length,
    confirmedCount: attendees.filter((a) => a.status === 'Confirmed').length,
    pendingCount: attendees.filter((a) => a.status === 'Pending').length,
    attendees,
  };
}

/** The picked day plus the picked clock time, in the phone's time zone. */
export function combineDateAndTime(day: Date, time: Date): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), time.getHours(), time.getMinutes(), 0, 0);
}
