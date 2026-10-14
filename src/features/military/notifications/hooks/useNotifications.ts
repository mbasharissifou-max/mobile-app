import { useMemo } from 'react';
import type { NotificationItem, NotificationSectionData } from '../types/notification.types';
import {
  notificationIcon,
  timeAgo,
  useListNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../../../notifications/notificationsApi';
import { militaryNotificationRoute } from '../../../notifications/notificationRoutes';

function sectionTitle(iso: string): string {
  const d = new Date(iso);
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const dayMs = 24 * 60 * 60 * 1000;
  if (d.getTime() >= startOfToday.getTime()) return 'Today';
  if (d.getTime() >= startOfToday.getTime() - dayMs) return 'Yesterday';
  return 'Earlier';
}

export function useNotifications() {
  const { data, isLoading, error, refetch } = useListNotificationsQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });
  const [markRead] = useMarkNotificationReadMutation();
  const [markAll] = useMarkAllNotificationsReadMutation();

  const sections = useMemo<NotificationSectionData[]>(() => {
    const groups = new Map<string, NotificationItem[]>();
    for (const n of data?.items ?? []) {
      const title = sectionTitle(n.createdAt);
      const item: NotificationItem = {
        id: n.id,
        icon: notificationIcon(n.type),
        title: n.title,
        description: n.description ?? '',
        time: timeAgo(n.createdAt),
        isNew: !n.isRead,
        type: n.type,
        route: militaryNotificationRoute(n),
      };
      groups.set(title, [...(groups.get(title) ?? []), item]);
    }
    return ['Today', 'Yesterday', 'Earlier']
      .filter((t) => groups.has(t))
      .map((title) => ({ title, data: groups.get(title) as NotificationItem[] }));
  }, [data]);

  const hasUnread = sections.some((s) => s.data.some((n) => n.isNew));

  return {
    data: sections,
    loading: isLoading,
    error: error ? 'Could not load notifications' : (null as string | null),
    refetch: () => refetch(),
    markAsRead: (id: string) => void markRead(id),
    markAllRead: () => void markAll(),
    hasUnread,
  };
}