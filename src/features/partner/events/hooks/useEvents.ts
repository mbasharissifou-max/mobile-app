import { useState, useMemo } from 'react';
import { MOCK_EVENTS } from '../constants/eventsData';
import { PartnerEvent } from '../types/event.types';

export function useEvents() {
  const [events] = useState<PartnerEvent[]>(MOCK_EVENTS);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredEvents = useMemo(() => {
    if (activeCategory === 'All') return events;
    return events.filter((e) => e.category === activeCategory);
  }, [events, activeCategory]);

  return {
    events: filteredEvents,
    activeCategory,
    setActiveCategory,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}