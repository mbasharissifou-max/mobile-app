import { useMemo } from 'react';
import { ANALYTICS_STATS } from '../constants/analyticsData';
import type { AnalyticsStat, MonthlyDataPoint, PropertyPerformance } from '../types/analytics.types';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';
import { useListMyInquiriesQuery } from '../../inquiries/services/inquiriesApi';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dollars = (cents: number) => Math.round(cents / 100);

/**
 * How the numbers are worked out (from the landlord's own listings and inquiries):
 * - Inquiries per month: real inquiries by the month they were sent.
 * - Views: the backend keeps a lifetime view count per listing, so the total is
 *   shown in the current month.
 * - Revenue per month: monthly rent of the listings that are occupied now and
 *   already existed that month.
 */
export function useAnalytics() {
  const { data: propData, isLoading, refetch } = useListMyPropertiesQuery();
  const { data: inquiries } = useListMyInquiriesQuery();

  const properties = useMemo(() => propData?.items ?? [], [propData]);

  const monthlyData = useMemo<MonthlyDataPoint[]>(() => {
    const now = new Date();
    const totalViews = properties.reduce((sum, p) => sum + (p.views ?? 0), 0);
    return Array.from({ length: 6 }, (_, i) => {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - (5 - i) + 1, 1);
      const inquiryCount = (inquiries ?? []).filter((q) => {
        const t = new Date(q.submittedAt).getTime();
        return t >= monthStart.getTime() && t < monthEnd.getTime();
      }).length;
      const revenue = properties
        .filter((p) => p.listingStatus === 'occupied' && new Date(p.createdAt).getTime() < monthEnd.getTime())
        .reduce((sum, p) => sum + dollars(p.baseRent), 0);
      return {
        month: MONTHS[monthStart.getMonth()],
        views: i === 5 ? totalViews : 0,
        revenue,
        inquiries: inquiryCount,
      };
    });
  }, [properties, inquiries]);

  const stats = useMemo<AnalyticsStat[]>(() => {
    const total = properties.length;
    const active = properties.filter((p) => p.listingStatus === 'available').length;
    const occupied = properties.filter((p) => p.listingStatus === 'occupied');
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const createdThisMonth = properties.filter((p) => new Date(p.createdAt) >= startOfMonth).length;
    const revenue = occupied.reduce((sum, p) => sum + dollars(p.baseRent), 0);
    const occupancy = total ? Math.round((occupied.length / total) * 100) : 0;
    const values = [
      { value: String(total), changeLabel: `+${createdThisMonth}` },
      { value: String(active), changeLabel: `${active}/${total}` },
      { value: String(occupied.length), changeLabel: `${occupancy}%` },
      { value: `$${revenue.toLocaleString('en-US')}`, changeLabel: `${occupied.length} rented` },
    ];
    return ANALYTICS_STATS.map((s, i) => ({ ...s, ...values[i], changePositive: true }));
  }, [properties]);

  const topProperties = useMemo<PropertyPerformance[]>(() => {
    const counts = new Map<string, number>();
    for (const q of inquiries ?? []) counts.set(q.propertyId, (counts.get(q.propertyId) ?? 0) + 1);
    return properties
      .map((p) => ({
        id: p.id,
        name: p.title,
        views: p.views ?? 0,
        inquiries: counts.get(p.id) ?? 0,
        revenue: p.listingStatus === 'occupied' ? dollars(p.baseRent) : 0,
        rank: 0,
      }))
      .sort((a, b) => b.inquiries - a.inquiries || b.views - a.views)
      .slice(0, 3)
      .map((p, i) => ({ ...p, rank: i + 1 }));
  }, [properties, inquiries]);

  return {
    monthlyData,
    stats,
    topProperties,
    loading: isLoading,
    error: null as string | null,
    refetch: () => void refetch(),
  };
}
