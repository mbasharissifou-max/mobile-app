import { useMemo, useState } from 'react';
import type { EventTimeframe, EventType } from '../types/event.types';
import {
  useCreatePartnerEventMutation,
  useDeletePartnerEventMutation,
  useListPartnerEventsQuery,
} from '../services/partnerEventsApi';
import { mapEvent } from './eventMappers';

export function useEvents() {
  const { data, refetch } = useListPartnerEventsQuery();
  const [removeEvent] = useDeletePartnerEventMutation();
  const [createEvent] = useCreatePartnerEventMutation();
  const [search, setSearch] = useState('');
  const [type, setType] = useState<EventType>('Events');
  const [timeframe, setTimeframe] = useState<EventTimeframe>('Upcoming');

  const events = useMemo(() => (data?.items ?? []).map(mapEvent), [data]);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return events.filter((event) => {
      const matchesType = event.type === type;
      const matchesTimeframe = event.timeframe === timeframe;
      const matchesSearch =
        query.length === 0 ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);
      return matchesType && matchesTimeframe && matchesSearch;
    });
  }, [events, search, type, timeframe]);

  const deleteEvent = (id: string) => {
    void removeEvent(id);
  };

  /** A copy is created as a draft with the same details. */
  const duplicateEvent = (id: string) => {
    const original = (data?.items ?? []).find((e) => e.id === id);
    if (!original) return;
    void createEvent({
      title: `${original.title} (Copy)`,
      type: original.type,
      startsAt: original.startsAt,
      endsAt: original.endsAt ?? undefined,
      location: original.location ?? undefined,
      description: original.description ?? undefined,
    });
  };

  return {
    events: filteredEvents,
    search,
    setSearch,
    type,
    setType,
    timeframe,
    setTimeframe,
    deleteEvent,
    duplicateEvent,
    refetch,
  };
}