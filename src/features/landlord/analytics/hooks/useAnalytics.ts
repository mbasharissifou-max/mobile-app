import { MONTHLY_DATA, ANALYTICS_STATS, TOP_PROPERTIES } from '../constants/analyticsData';

export function useAnalytics() {
  return {
    monthlyData: MONTHLY_DATA,
    stats: ANALYTICS_STATS,
    topProperties: TOP_PROPERTIES,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}