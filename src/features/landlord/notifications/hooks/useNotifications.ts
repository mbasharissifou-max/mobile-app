import { useMemo } from 'react';
import { LandlordNotification } from '../types/notification.types';
import { landlordNotificationRoute } from '../../../notifications/notificationRoutes';
import {
  timeAgo,
  useListNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../../../notifications/notificationsApi';

const LANDLORD_TYPES = ['inquiry', 'property', 'verification', 'payment', 'message'] as const;

export function useNotifications() {
  const { data, isLoading, error, refetch } = useListNotificationsQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });
  const [markRead] = useMarkNotificationReadMutation();
  const [markAll] = useMarkAllNotificationsReadMutation();

  const notifications = useMemo<LandlordNotification[]>(
    () =>
      (data?.items ?? []).map((n) => ({
        id: n.id,
        title: n.title,
        description: n.description ?? '',
        timestamp: timeAgo(n.createdAt),
        isRead: n.isRead,
        route: landlordNotificationRoute(n),
        type: (LANDLORD_TYPES as readonly string[]).includes(n.type)
          ? (n.type as LandlordNotification['type'])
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
    refetch: () => refetch(),
  };
}