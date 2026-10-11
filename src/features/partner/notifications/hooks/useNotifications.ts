import { useMemo } from 'react';
import { PartnerNotification } from '../types/notification.types';
import {
  timeAgo,
  useListNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../../../notifications/notificationsApi';

const PARTNER_TYPES = ['report', 'event', 'job', 'resource', 'message'] as const;

export function useNotifications() {
  const { data, isLoading, error, refetch } = useListNotificationsQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });
  const [markRead] = useMarkNotificationReadMutation();
  const [markAll] = useMarkAllNotificationsReadMutation();

  const notifications = useMemo<PartnerNotification[]>(
    () =>
      (data?.items ?? []).map((n) => ({
        id: n.id,
        title: n.title,
        description: n.description ?? '',
        timestamp: timeAgo(n.createdAt),
        isRead: n.isRead,
        type: (PARTNER_TYPES as readonly string[]).includes(n.type)
          ? (n.type as PartnerNotification['type'])
          : 'message',
      })),
    [data],
  );

  return {
    notifications,
    markAsRead: (id: string) => void markRead(id),
    markAllRead: () => void markAll(),
    loading: isLoading,
    error: error ? 'Could not load notifications' : (null as string | null),
    refetch: () => void refetch(),
  };
}
