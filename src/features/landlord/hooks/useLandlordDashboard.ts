import { useMemo } from 'react';
import type { LandlordStats, ActivityItem } from '../types/landlord.types';
import { MOCK_STATS, MOCK_ACTIVITY, MOCK_LANDLORD_USER } from '../constants/landlordData';

export function useLandlordDashboard() {
  const stats: LandlordStats = MOCK_STATS;
  const activities: ActivityItem[] = MOCK_ACTIVITY;
  const userName = MOCK_LANDLORD_USER.name;
  const companyName = MOCK_LANDLORD_USER.companyName;

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  return {
    stats,
    activities,
    userName,
    companyName,
    greeting,
    loading: false,
  };
}