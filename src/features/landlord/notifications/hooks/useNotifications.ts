import { useMemo } from 'react';
import { LandlordNotification } from '../types/notification.types';
import {
  landlordNotificationRoute,
  type NotificationRouteFn,
} from '../../../notifications/notificationRoutes';
import {
  timeAgo,
  useListNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../../../notifications/notificationsApi';

const LANDLORD_TYPES = ['inquiry', 'property', 'verification', 'payment', 'message'] as const;

/** `routeFor` maps a notification to a screen; landlords by default (service providers pass their own). */
export function useNotifications(routeFor: NotificationRouteFn = landlordNotificationRoute) {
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
        route: routeFor(n),
        type: (LANDLORD_TYPES as readonly string[]).includes(n.type)
          ? (n.type as LandlordNotification['type'])
          : 'message',
      })),
    [data, routeFor],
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