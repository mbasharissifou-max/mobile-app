// src/features/landlord/analytics/constants/analyticsData.ts
import { MonthlyDataPoint, PropertyPerformance, AnalyticsStat } from '../types/analytics.types';

export const MONTHLY_DATA: MonthlyDataPoint[] = [
  { month: 'Sep', views: 420, revenue: 4800, inquiries: 8  },
  { month: 'Oct', views: 380, revenue: 5100, inquiries: 12 },
  { month: 'Nov', views: 510, revenue: 5200, inquiries: 15 },
  { month: 'Dec', views: 470, revenue: 5300, inquiries: 11 },
  { month: 'Jan', views: 560, revenue: 5400, inquiries: 18 },
  { month: 'Feb', views: 590, revenue: 5450, inquiries: 20 },
];

export const ANALYTICS_STATS: AnalyticsStat[] = [
  {
    label: 'Total Listings',
    value: '3',
    changeLabel: '+1',
    changePositive: true,
    iconName: 'business-outline',
    iconBg: 'rgba(22, 59, 115, 0.082)',
    iconColor: '#163B73',
  },
  {
    label: 'Active Listings',
    value: '2',
    changeLabel: '−1',
    changePositive: false,
    iconName: 'home-outline',
    iconBg: 'rgba(34, 197, 94, 0.082)',
    iconColor: '#22C55E',
  },
  {
    label: 'Occupied',
    value: '1',
    changeLabel: '33%',
    changePositive: true,
    iconName: 'people-outline',
    iconBg: 'rgba(124, 58, 237, 0.082)',
    iconColor: '#7C3AED',
  },
  {
    label: 'Revenue',
    value: '$5,450',
    changeLabel: '+12%',
    changePositive: true,
    iconName: 'flash-outline',
    iconBg: 'rgba(245, 158, 11, 0.082)',
    iconColor: '#F59E0B',
  },
];

export const TOP_PROPERTIES: PropertyPerformance[] = [
  { id: 'prop-1', name: 'Sunset Ridge Apts',    views: 342, inquiries: 18, revenue: 1850, rank: 1 },
  { id: 'prop-2', name: 'Lakewood Family Home', views: 218, inquiries: 11, revenue: 2400, rank: 2 },
  { id: 'prop-3', name: 'Harbor View Studio',   views: 89,  inquiries: 4,  revenue: 1200, rank: 3 },
];