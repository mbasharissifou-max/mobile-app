import { useMemo } from 'react';
import { ANALYTICS_STAT_TEMPLATES } from '../constants/analyticsData';
import type {
  AnalyticsStat,
  MonthlyDataPoint,
  OccupancyBreakdown,
  PropertyPerformance,
} from '../types/analytics.types';
import { useGetLandlordAnalyticsQuery } from '../services/analyticsApi';

/**
 * Landlord analytics — fully server-driven (GET /landlord/properties/analytics).
 *
 * - Views: counted per day on the backend whenever a military user opens the
 *   listing, so the trend only has history from when tracking started.
 * - Inquiries: real inquiries by the month they were sent.
 * - Revenue: monthly rent of listings that are occupied (since the month they
 *   were marked occupied).
 */
export function useAnalytics() {
  const { data, isLoading, isFetching, error, refetch } = useGetLandlordAnalyticsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const monthlyData = useMemo<MonthlyDataPoint[]>(
    () =>
      (data?.monthly ?? []).map((m) => ({
        month: m.label,
        views: m.views,
        revenue: m.revenue,
        inquiries: m.inquiries,
      })),
    [data],
  );

  const stats = useMemo<AnalyticsStat[]>(() => {
    const s = data?.summary;
    const total = s?.totalListings ?? 0;
    const change = s?.revenueChangePct ?? 0;
    const values = [
      {
        value: String(total),
        changeLabel: `+${s?.newListingsThisMonth ?? 0}`,
        changePositive: true,
      },
      {
        value: String(s?.activeListings ?? 0),
        changeLabel: `${s?.activeListings ?? 0}/${total}`,
        changePositive: true,
      },
      {
        value: String(s?.occupiedListings ?? 0),
        changeLabel: `${s?.occupancyRate ?? 0}%`,
        changePositive: true,
      },
      {
        value: `$${(s?.monthlyRevenue ?? 0).toLocaleString('en-US')}`,
        changeLabel: `${change >= 0 ? '+' : ''}${change}%`,
        changePositive: change >= 0,
      },
    ];
    return ANALYTICS_STAT_TEMPLATES.map((t, i) => ({ ...t, ...values[i] }));
  }, [data]);

  const topProperties = useMemo<PropertyPerformance[]>(
    () =>
      (data?.topProperties ?? []).map((p, i) => ({
        id: p.id,
        name: p.title,
        views: p.views,
        inquiries: p.inquiries,
        revenue: p.revenue,
        rank: i + 1,
      })),
    [data],
  );

  const occupancy = useMemo<OccupancyBreakdown>(
    () => ({
      occupied: data?.occupancy.occupied ?? 0,
      vacant: data?.occupancy.available ?? 0,
      pending: data?.occupancy.other ?? 0,
    }),
    [data],
  );

  return {
    monthlyData,
    stats,
    topProperties,
    occupancy,
    loading: isLoading,
    refreshing: isFetching && !isLoading,
    error: error ? 'Could not load analytics' : (null as string | null),
    refetch,
  };
}
