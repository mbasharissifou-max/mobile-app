import { useMemo } from 'react';
import { MOCK_PARTNER_STATS, MOCK_QUICK_STATS, MOCK_SCHEDULE, MOCK_ACTIVITY_FEED, MOCK_PARTNER_MESSAGES, MOCK_PARTNER_USER } from '../constants/partnerData';

export function usePartnerDashboard() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return {
    stats: MOCK_PARTNER_STATS,
    quickStats: MOCK_QUICK_STATS,
    schedule: MOCK_SCHEDULE,
    activityFeed: MOCK_ACTIVITY_FEED,
    recentMessages: MOCK_PARTNER_MESSAGES,
    userName: MOCK_PARTNER_USER.name,
    rank: MOCK_PARTNER_USER.rank,
    baseName: MOCK_PARTNER_USER.baseName,
    greeting,
    date,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}