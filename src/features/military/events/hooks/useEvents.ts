import { useMemo } from 'react';
import {
  useCancelRsvpMutation,
  useGetCommunityEventQuery,
  useListMyRsvpsQuery,
  useListUpcomingEventsQuery,
  useRsvpToEventMutation,
  type ApiCommunityEvent,
} from '../services/militaryEventsApi';

export interface CommunityEventView {
  id: string;
  title: string;
  isAnnouncement: boolean;
  dateLabel: string;
  timeLabel: string;
  location: string;
  description: string;
  coverUrl?: string;
  attendeeCount: number;
  maxParticipants: number | null;
  isFull: boolean;
  going: boolean;
}

const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const fmtTime = (d: Date) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export function toEventView(e: ApiCommunityEvent, rsvps: string[]): CommunityEventView {
  const start = new Date(e.startsAt);
  const end = e.endsAt ? new Date(e.endsAt) : null;
  const going = rsvps.includes(e.id);
  const count = e.attendeeCount ?? 0;
  const max = e.maxParticipants ?? null;
  return {
    id: e.id,
    title: e.title,
    isAnnouncement: e.type === 'announcement',
    dateLabel: fmtDate(start),
    timeLabel: end ? `${fmtTime(start)} – ${fmtTime(end)}` : fmtTime(start),
    location: e.location ?? '',
    description: e.description ?? '',
    coverUrl: e.coverImageUrl || undefined,
    attendeeCount: count,
    maxParticipants: max,
    isFull: max !== null && count >= max && !going,
    going,
  };
}

/** `location`: only events whose location contains this text (e.g. the destination city). */
export function useUpcomingEvents(location?: string) {
  const list = useListUpcomingEventsQuery(location ? { location } : undefined);
  const rsvps = useListMyRsvpsQuery();
  const events = useMemo(
    () => (list.data?.items ?? []).map((e) => toEventView(e, rsvps.data ?? [])),
    [list.data, rsvps.data],
  );
  return {
    events,
    loading: list.isLoading,
    error: list.isError,
    refetch: async () => {
      await Promise.all([list.refetch(), rsvps.refetch()]);
    },
  };
}

export function useEventDetail(id: string) {
  const query = useGetCommunityEventQuery(id, { skip: !id });
  const rsvps = useListMyRsvpsQuery();
  const [rsvp, { isLoading: joining }] = useRsvpToEventMutation();
  const [cancel, { isLoading: cancelling }] = useCancelRsvpMutation();
  const event = useMemo(
    () => (query.data ? toEventView(query.data, rsvps.data ?? []) : undefined),
    [query.data, rsvps.data],
  );
  return {
    event,
    loading: query.isLoading,
    notFound: query.isError,
    busy: joining || cancelling,
    join: () => rsvp(id).unwrap(),
    leave: () => cancel(id).unwrap(),
    refetch: async () => {
      await Promise.all([query.refetch(), rsvps.refetch()]);
    },
  };
}
