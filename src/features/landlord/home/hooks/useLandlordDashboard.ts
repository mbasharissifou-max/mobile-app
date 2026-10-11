import { useMemo } from 'react';
import { QUICK_ACTIONS } from '../constants/landlordData';
import type { ActivityItem, LandlordMessage, LandlordStats } from '../types/landlord.types';
import { colors } from '@/shared/theme/colors';
import { useAuth } from '@/shared/context/AuthContext';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';
import { useGetMeQuery } from '../../profile/services/landlordProfileApi';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { timeAgo, useListNotificationsQuery } from '../../../notifications/notificationsApi';

const ACTIVITY_TYPES: Record<string, { type: ActivityItem['type']; color: string }> = {
  inquiry: { type: 'new_inquiry', color: colors.info },
  property: { type: 'property_approved', color: colors.success },
  verification: { type: 'verification_done', color: colors.success },
  message: { type: 'new_message', color: colors.accent },
};

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function useLandlordDashboard() {
  const { user } = useAuth();
  const { data: me } = useGetMeQuery();
  const { data: propData, isLoading, refetch } = useListMyPropertiesQuery();
  const { data: notifications } = useListNotificationsQuery(undefined, { pollingInterval: 20000, refetchOnMountOrArgChange: true });
  const { data: conversations } = useListConversationsQuery();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const stats = useMemo<LandlordStats>(() => {
    const items = propData?.items ?? [];
    const occupied = items.filter((p) => p.listingStatus === 'occupied');
    return {
      totalListings: propData?.total ?? items.length,
      occupiedCount: occupied.length,
      vacantCount: items.filter((p) => p.listingStatus === 'available').length,
      monthlyRevenue: occupied.reduce((sum, p) => sum + Math.round(p.baseRent / 100), 0),
      revenueChange: 0,
    };
  }, [propData]);

  const activities = useMemo<ActivityItem[]>(
    () =>
      (notifications?.items ?? []).slice(0, 5).map((n) => {
        const mapped = ACTIVITY_TYPES[n.type] ?? { type: 'property_viewed' as const, color: colors.primaryLight };
        return {
          id: n.id,
          type: mapped.type,
          title: n.title,
          subtitle: n.description ?? '',
          timestamp: timeAgo(n.createdAt),
          iconColor: mapped.color,
        };
      }),
    [notifications],
  );

  const recentMessages = useMemo<LandlordMessage[]>(
    () =>
      (conversations ?? []).slice(0, 3).map((c) => {
        const other = c.participants.find((p) => p.userId !== user?.id)?.user;
        const name = other?.name ?? 'Conversation';
        return {
          id: c.id,
          sender: name,
          preview: c.lastMessage?.content ?? '',
          time: timeAgo(c.lastMessage?.createdAt ?? c.updatedAt),
          initials: initialsOf(name),
          unreadCount: c.unreadCount > 0 ? c.unreadCount : undefined,
        };
      }),
    [conversations, user?.id],
  );

  return {
    stats,
    activities,
    recentMessages,
    quickActions: QUICK_ACTIONS,
    userName: me?.name ?? user?.name ?? '',
    companyName: me?.landlordProfile?.companyName ?? '',
    greeting,
    loading: isLoading,
    error: null as string | null,
    refetch: () => void refetch(),
  };
}
