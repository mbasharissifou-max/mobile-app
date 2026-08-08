import { QUICK_ACTIONS, FEATURED_PROPERTIES, RECENT_MESSAGES, UPCOMING_REMINDERS } from '../constants/dashboardData';

export function useDashboard() {
  return {
    quickActions: QUICK_ACTIONS,
    featuredProperties: FEATURED_PROPERTIES,
    recentMessages: RECENT_MESSAGES,
    upcomingReminders: UPCOMING_REMINDERS,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}