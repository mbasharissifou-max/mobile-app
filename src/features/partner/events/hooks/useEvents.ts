import { useMemo, useState } from 'react';
import { MOCK_EVENTS } from '../constants/eventsData';
import type { EventTimeframe, EventType, PartnerEvent } from '../types/event.types';

export function useEvents() {
  const [events, setEvents] = useState<PartnerEvent[]>(MOCK_EVENTS);
  const [search, setSearch] = useState('');
  const [type, setType] = useState<EventType>('Events');
  const [timeframe, setTimeframe] = useState<EventTimeframe>('Upcoming');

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
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  const duplicateEvent = (id: string) => {
    setEvents((prev) => {
      const original = prev.find((event) => event.id === id);
      if (!original) return prev;
      const copy: PartnerEvent = {
        ...original,
        id: `${original.id}-copy-${Date.now()}`,
        title: `${original.title} (Copy)`,
      };
      return [...prev, copy];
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
  };
}