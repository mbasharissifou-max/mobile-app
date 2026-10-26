// src/features/landlord/analytics/constants/analyticsData.ts
//
// Presentation-only config (labels / icons / colours). All numbers come from
// GET /landlord/properties/analytics — see hooks/useAnalytics.ts.

import type { AnalyticsStat } from '../types/analytics.types';

export const ANALYTICS_STAT_TEMPLATES: Omit<AnalyticsStat, 'value' | 'changeLabel' | 'changePositive'>[] = [
  {
    label: 'Total Listings',
    iconName: 'business-outline',
    iconBg: 'rgba(22, 59, 115, 0.082)',
    iconColor: '#163B73',
  },
  {
    label: 'Active Listings',
    iconName: 'home-outline',
    iconBg: 'rgba(34, 197, 94, 0.082)',
    iconColor: '#22C55E',
  },
  {
    label: 'Occupied',
    iconName: 'people-outline',
    iconBg: 'rgba(124, 58, 237, 0.082)',
    iconColor: '#7C3AED',
  },
  {
    label: 'Rent Roll',
    iconName: 'flash-outline',
    iconBg: 'rgba(245, 158, 11, 0.082)',
    iconColor: '#F59E0B',
  },
];
