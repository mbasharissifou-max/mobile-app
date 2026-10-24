import { useCallback, useMemo } from 'react';
import { colors } from '../../../../shared/theme';
import { QUICK_STAT_DEFS } from '../constants/partnerData';
import type { ActivityFeedItem, PartnerMessage, PartnerStats, QuickStat, ScheduleItem } from '../types/partner.types';
import { useAuth } from '@/shared/context/AuthContext';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { timeAgo, useListNotificationsQuery } from '../../../notifications/notificationsApi';
import { usePartnerOverview } from './usePartnerOverview';

const DOT_COLORS: Record<string, string> = {
  report: colors.error,
  job: colors.success,
  event: colors.primaryLight,
  resource: colors.info,
  message: colors.accent,
};

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function usePartnerDashboard() {
  const { user } = useAuth();
  const overview = usePartnerOverview();
  const { data: notifications, refetch: refetchNotifications } = useListNotificationsQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });
  const { data: conversations, refetch: refetchConversations } = useListConversationsQuery();
  const refetchOverview = overview.refetch;
  const refetch = useCallback(
    () => Promise.all([refetchOverview(), refetchNotifications(), refetchConversations()]),
    [refetchOverview, refetchNotifications, refetchConversations],
  );

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const stats = useMemo<PartnerStats>(
    () => ({
      familiesServed: overview.familiesServed,
      activeResources: overview.activeResources,
      openReports: overview.openReports,
      publishedJobs: overview.publishedJobs,
      unreadMessages: overview.unreadMessages,
    }),
    [overview],
  );

  const quickStats = useMemo<QuickStat[]>(() => {
    const values = [stats.familiesServed, stats.activeResources, stats.openReports, stats.publishedJobs];
    return QUICK_STAT_DEFS.map((q, i) => ({ ...q, value: values[i] }));
  }, [stats]);

  const schedule = useMemo<ScheduleItem[]>(
    () =>
      overview.upcomingEvents.map((e) => ({
        id: e.id,
        time: new Date(e.startsAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
          ' · ' +
          new Date(e.startsAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        title: e.title,
      })),
    [overview.upcomingEvents],
  );

  const activityFeed = useMemo<ActivityFeedItem[]>(
    () =>
      (notifications?.items ?? []).slice(0, 5).map((n) => ({
        id: n.id,
        description: n.title,
        timestamp: timeAgo(n.createdAt),
        dotColor: DOT_COLORS[n.type] ?? colors.primaryLight,
      })),
    [notifications],
  );

  const recentMessages = useMemo<PartnerMessage[]>(
    () =>
      (conversations ?? []).slice(0, 3).map((c) => {
        const other = c.participants.find((p) => p.userId !== user?.id);
        const name = other?.user?.name ?? 'Conversation';
        return {
          id: c.id,
          initials: initialsOf(name),
          sender: name,
          preview: c.lastMessage?.content ?? '',
          time: timeAgo(c.lastMessage?.createdAt ?? c.updatedAt),
          isOnline: other?.isOnline,
          unreadCount: c.unreadCount > 0 ? c.unreadCount : undefined,
        };
      }),
    [conversations, user?.id],
  );

  return {
    stats,
    quickStats,
    schedule,
    activityFeed,
    recentMessages,
    userName: overview.name,
    rank: overview.rank,
    baseName: overview.baseName,
    greeting,
    date,
    unreadNotifications: (notifications?.items ?? []).filter((n) => !n.isRead).length,
    upcomingEventsCount: overview.upcomingEventsCount,
    loading: overview.isLoading,
    error: overview.isError ? 'Could not load your dashboard' : (null as string | null),
    refetch,
  };
}
