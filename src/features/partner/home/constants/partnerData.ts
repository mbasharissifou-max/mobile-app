import type { QuickStat } from '../types/partner.types';

/** The quick-action tiles; the numbers are filled in from the partner's real data. */
export const QUICK_STAT_DEFS: QuickStat[] = [
  { id: '1', label: 'Families Served', value: 0, icon: 'people-outline', route: '/(partner)/events' },
  { id: '2', label: 'Active Resources', value: 0, icon: 'grid-outline', route: '/(partner)/resources' },
  { id: '3', label: 'Open Reports', value: 0, icon: 'flag-outline', isAlert: true, route: '/(partner)/reports' },
  { id: '4', label: 'Published Jobs', value: 0, icon: 'briefcase-outline', route: '/(partner)/jobs' },
];
