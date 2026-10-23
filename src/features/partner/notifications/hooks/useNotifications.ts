import { useMemo } from 'react';
import { PartnerNotification } from '../types/notification.types';
import { partnerNotificationRoute } from '../../../notifications/notificationRoutes';
import {
  timeAgo,
  useListNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../../../notifications/notificationsApi';

const PARTNER_TYPES = ['report', 'event', 'job', 'resource', 'message'] as const;

/** Backend types the partner screen groups under one of its own. */
const TYPE_ALIAS: Record<string, PartnerNotification['type']> = { job_posted: 'job' };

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
        route: partnerNotificationRoute(n),
        type: (PARTNER_TYPES as readonly string[]).includes(n.type)
          ? (n.type as PartnerNotification['type'])
          : (TYPE_ALIAS[n.type] ?? 'message'),
      })),
    [data],
  );

  return {
    notifications,
    markAsRead: (id: string) => void markRead(id),
    markAllRead: () => void markAll(),
    loading: isLoading,
    error: error ? 'Could not load notifications' : (null as string | null),
    refetch: () => refetch(),
  };
}
