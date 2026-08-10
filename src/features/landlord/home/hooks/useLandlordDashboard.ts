import { useMemo } from 'react';
import { MOCK_STATS, MOCK_ACTIVITY, MOCK_LANDLORD_USER, MOCK_RECENT_MESSAGES, QUICK_ACTIONS } from '../constants/landlordData';

export function useLandlordDashboard() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  return {
    stats: MOCK_STATS,
    activities: MOCK_ACTIVITY,
    recentMessages: MOCK_RECENT_MESSAGES,
    quickActions: QUICK_ACTIONS,
    userName: MOCK_LANDLORD_USER.name,
    companyName: MOCK_LANDLORD_USER.companyName,
    greeting,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}