import { useMemo, useState } from 'react';
import { extractErrorMessage } from '@/shared/utils/apiError';
import { useToast } from '@/shared/hooks/useToast';
import type { EventTimeframe, EventType } from '../types/event.types';
import {
  useCreatePartnerEventMutation,
  useDeletePartnerEventMutation,
  useListPartnerEventsQuery,
} from '../services/partnerEventsApi';
import { mapEvent } from './eventMappers';

export function useEvents() {
  const toast = useToast();
  const { data, refetch, isLoading, isError } = useListPartnerEventsQuery();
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

  const deleteEvent = async (id: string): Promise<boolean> => {
    try {
      await removeEvent(id).unwrap();
      toast.success('Event deleted', 'It has been removed for good.');
      return true;
    } catch (e) {
      toast.error('Could not delete event', extractErrorMessage(e, 'Please try again.'));
      return false;
    }
  };

  /** A copy is created as a draft with the same details. */
  const duplicateEvent = async (id: string): Promise<void> => {
    const original = (data?.items ?? []).find((e) => e.id === id);
    if (!original) return;
    try {
      await createEvent({
        title: `${original.title} (Copy)`.slice(0, 200),
        type: original.type,
        startsAt: original.startsAt,
        endsAt: original.endsAt ?? undefined,
        location: original.location ?? undefined,
        description: original.description ?? undefined,
        maxParticipants: original.maxParticipants ?? undefined,
        coverImageUrl: original.coverImageUrl ?? undefined,
      }).unwrap();
      toast.success('Event duplicated', 'The copy is saved as a draft.');
    } catch (e) {
      toast.error('Could not duplicate event', extractErrorMessage(e, 'Please try again.'));
    }
  };

  return {
    events: filteredEvents,
    totalCount: events.length,
    isLoading,
    isError,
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
