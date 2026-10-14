// src/features/landlord/analytics/types/analytics.types.ts

export interface MonthlyDataPoint {
  /** Short month label, e.g. "Oct" */
  month: string;
  views: number;
  revenue: number;
  inquiries: number;
}

export interface PropertyPerformance {
  id: string;
  name: string;
  views: number;
  inquiries: number;
  revenue: number;
  rank: number;
}

export interface AnalyticsStat {
  label: string;
  value: string;
  changeLabel: string;
  changePositive: boolean;
  iconName: string;
  iconBg: string;
  iconColor: string;
}

export interface OccupancyBreakdown {
  occupied: number;
  vacant: number;
  pending: number;
}
