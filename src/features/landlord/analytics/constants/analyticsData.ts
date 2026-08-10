import { MonthlyDataPoint, PropertyPerformance, AnalyticsStat } from '../types/analytics.types';

export const MONTHLY_DATA: MonthlyDataPoint[] = [
  { month: 'Sep', views: 420, revenue: 4800, inquiries: 8 },
  { month: 'Oct', views: 380, revenue: 5100, inquiries: 12 },
  { month: 'Nov', views: 510, revenue: 5200, inquiries: 15 },
  { month: 'Dec', views: 470, revenue: 5300, inquiries: 11 },
  { month: 'Jan', views: 560, revenue: 5400, inquiries: 18 },
  { month: 'Feb', views: 590, revenue: 5450, inquiries: 20 },
];

export const ANALYTICS_STATS: AnalyticsStat[] = [
  { label: 'Total Listings', value: '3', change: 1 },
  { label: 'Active', value: '2', change: -1 },
  { label: 'Revenue', value: '+33%', change: 33 },
  { label: 'Growth', value: '+12%', change: 12 },
];

export const TOP_PROPERTIES: PropertyPerformance[] = [
  { id: 'prop-1', name: 'Sunset Ridge Apartments', views: 342, inquiries: 18, revenue: 1850, rank: 1 },
  { id: 'prop-2', name: 'Lakewood Family Home', views: 218, inquiries: 11, revenue: 2100, rank: 2 },
  { id: 'prop-3', name: 'Harbor View Studio', views: 89, inquiries: 4, revenue: 1200, rank: 3 },
];