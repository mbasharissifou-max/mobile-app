import { useCallback, useEffect, useMemo } from 'react';
import { useFocusEffect } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/landlordData';
import type { ActivityItem, LandlordMessage, LandlordStats } from '../types/landlord.types';
import { colors } from '@/shared/theme/colors';
import { useAuth } from '@/shared/context/AuthContext';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';
import { useGetMeQuery } from '../../profile/services/landlordProfileApi';
import { useGetLandlordAnalyticsQuery } from '../../analytics/services/analyticsApi';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { useMessagingSocket } from '../../../messaging/hooks/useMessagingSocket';
import { timeAgo, useListNotificationsQuery } from '../../../notifications/notificationsApi';
import { landlordNotificationRoute } from '../../../notifications/notificationRoutes';

const ACTIVITY_TYPES: Record<string, { type: ActivityItem['type']; color: string }> = {
  inquiry: { type: 'new_inquiry', color: colors.info },
  property: { type: 'property_approved', color: colors.success },
  verification: { type: 'verification_done', color: colors.success },
  message: { type: 'new_message', color: colors.accent },
};

const RECENT_MESSAGES_LIMIT = 3;
const RECENT_ACTIVITY_LIMIT = 5;

const initialsOf = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function useLandlordDashboard() {
  const { user } = useAuth();
  const { subscribe } = useMessagingSocket();

  const me = useGetMeQuery(undefined, { refetchOnMountOrArgChange: true });
  const properties = useListMyPropertiesQuery(undefined, { refetchOnMountOrArgChange: true });
  const analytics = useGetLandlordAnalyticsQuery(undefined, { refetchOnMountOrArgChange: true });
  const notifications = useListNotificationsQuery(undefined, {
    pollingInterval: 20000,
    refetchOnMountOrArgChange: true,
  });
  const conversations = useListConversationsQuery(undefined, { refetchOnMountOrArgChange: true });

  // Keep "Latest Messages" live: any new message / read receipt refreshes it.
  const refetchConversations = conversations.refetch;
  useEffect(() => {
    const offNew = subscribe('message:new', () => void refetchConversations());
    const offRead = subscribe('conversation:read', () => void refetchConversations());
    return () => {
      offNew();
      offRead();
    };
  }, [subscribe, refetchConversations]);

  // Coming back to the Home tab (e.g. after reading a chat) shows fresh data.
  const refetchNotifications = notifications.refetch;
  useFocusEffect(
    useCallback(() => {
      void refetchConversations();
      void refetchNotifications();
    }, [refetchConversations, refetchNotifications]),
  );

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const stats = useMemo<LandlordStats>(() => {
    const items = properties.data?.items ?? [];
    const summary = analytics.data?.summary;
    const occupied = items.filter((p) => p.listingStatus === 'occupied').length;
    const vacant = items.filter((p) => p.listingStatus === 'available').length;
    const total = properties.data?.total ?? items.length;
    return {
      totalListings: total,
      occupiedCount: occupied,
      vacantCount: vacant,
      pendingCount: Math.max(0, total - occupied - vacant),
      monthlyRevenue: summary?.monthlyRevenue ?? 0,
      revenueChange: summary?.revenueChangePct ?? 0,
    };
  }, [properties.data, analytics.data]);

  const activities = useMemo<ActivityItem[]>(
    () =>
      (notifications.data?.items ?? []).slice(0, RECENT_ACTIVITY_LIMIT).map((n) => {
        const mapped = ACTIVITY_TYPES[n.type] ?? {
          type: 'property_viewed' as const,
          color: colors.primaryLight,
        };
        return {
          id: n.id,
          type: mapped.type,
          title: n.title,
          subtitle: n.description ?? '',
          timestamp: timeAgo(n.createdAt),
          iconColor: mapped.color,
          isRead: n.isRead,
          route: landlordNotificationRoute(n),
        };
      }),
    [notifications.data],
  );

  // Most recent conversations first — by their latest message, not list order.
  const recentMessages = useMemo<LandlordMessage[]>(() => {
    const list = [...(conversations.data ?? [])].filter((c) => c.lastMessage);
    list.sort((a, b) => {
      const aTime = new Date(a.lastMessage?.sentAt ?? a.updatedAt).getTime();
      const bTime = new Date(b.lastMessage?.sentAt ?? b.updatedAt).getTime();
      return bTime - aTime;
    });
    return list.slice(0, RECENT_MESSAGES_LIMIT).map((c) => {
      const other = c.participants.find((p) => p.userId !== user?.id);
      const name = other?.user?.name ?? 'Conversation';
      const last = c.lastMessage;
      const preview =
        last?.type === 'image'
          ? 'Sent a photo'
          : last?.type === 'audio'
            ? 'Sent a voice message'
            : last?.type === 'file'
              ? 'Sent a file'
              : last?.type === 'call'
                ? 'Call'
                : (last?.content ?? '');
      return {
        id: c.id,
        sender: name,
        preview,
        time: timeAgo(last?.sentAt ?? c.updatedAt),
        initials: initialsOf(name),
        unreadCount: c.unreadCount > 0 ? c.unreadCount : undefined,
        avatarUrl: other?.user?.avatarUrl ?? other?.user?.avatar ?? undefined,
        isOnline: other?.isOnline ?? false,
      };
    });
  }, [conversations.data, user?.id]);

  const unreadNotificationCount = useMemo(
    () => (notifications.data?.items ?? []).filter((n) => !n.isRead).length,
    [notifications.data],
  );

  const refetch = useCallback(
    () =>
      Promise.all([
        me.refetch(),
        properties.refetch(),
        analytics.refetch(),
        notifications.refetch(),
        conversations.refetch(),
      ]),
    [me, properties, analytics, notifications, conversations],
  );

  return {
    stats,
    activities,
    recentMessages,
    quickActions: QUICK_ACTIONS,
    userName: me.data?.name ?? user?.name ?? '',
    companyName: me.data?.landlordProfile?.companyName ?? '',
    avatarUrl: me.data?.avatarUrl ?? null,
    greeting,
    unreadNotificationCount,
    loading: properties.isLoading,
    error: null as string | null,
    refetch,
  };
}
