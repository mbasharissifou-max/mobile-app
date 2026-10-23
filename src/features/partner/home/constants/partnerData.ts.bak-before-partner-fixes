import { PartnerStats, ScheduleItem, ActivityFeedItem, PartnerUser, PartnerMessage, QuickStat } from '../types/partner.types';
import { colors } from '../../../../shared/theme';

export const MOCK_PARTNER_USER: PartnerUser = {
  id: 'partner-1',
  name: 'Marcus Thompson',
  rank: 'SSgt',
  baseName: 'Fort Liberty',
  email: 'm.thompson@fortliberty.mil',
  phone: '(910) 396-0000',
  isVerified: true,
};

export const MOCK_PARTNER_STATS: PartnerStats = {
  familiesServed: 1247,
  activeResources: 48,
  openReports: 23,
  publishedJobs: 18,
  unreadMessages: 6,
};

export const MOCK_QUICK_STATS: QuickStat[] = [
  { id: '1', label: 'Families Served', value: 1247, icon: 'people-outline', route: '/(partner)/reports' },
  { id: '2', label: 'Active Resources', value: 48, icon: 'grid-outline', route: '/(partner)/resources' },
  { id: '3', label: 'Open Reports', value: 23, icon: 'flag-outline', isAlert: true, route: '/(partner)/reports' },
  { id: '4', label: 'Published Jobs', value: 18, icon: 'briefcase-outline', route: '/(partner)/jobs' },
];

export const MOCK_SCHEDULE: ScheduleItem[] = [
  { id: 'sch-1', time: '10:00 AM', title: 'Family Day Event Setup Review' },
  { id: 'sch-2', time: '2:00 PM', title: 'Q3 Resource Submissions Review' },
  { id: 'sch-3', time: '4:30 PM', title: 'Spouse Employment Workshop Planning' },
];

export const MOCK_ACTIVITY_FEED: ActivityFeedItem[] = [
  { id: 'act-1', description: 'New report submitted by Rodriguez Family', timestamp: '2 min ago', dotColor: colors.error },
  { id: 'act-2', description: 'Job listing by Booz Allen approved', timestamp: '1 hr ago', dotColor: colors.success },
  { id: 'act-3', description: 'PCS Orientation event published', timestamp: '3 hrs ago', dotColor: colors.primaryLight },
  { id: 'act-4', description: 'New resource: JAG Legal Services added', timestamp: '5 hrs ago', dotColor: colors.info },
  { id: 'act-5', description: 'Williams, Sarah left a resource review', timestamp: '1d ago', dotColor: colors.accent },
];

export const MOCK_PARTNER_MESSAGES: PartnerMessage[] = [
  { id: 'msg-1', initials: 'RF', sender: 'Rodriguez Family', preview: 'Thank you for the update!', time: '2m', isOnline: true, unreadCount: 3 },
  { id: 'msg-2', initials: 'WS', sender: 'Williams, Sarah', preview: 'When is the next PCS orientation?', time: '18m', isOnline: true, unreadCount: 1 },
  { id: 'msg-3', initials: 'DM', sender: 'Davis, Michael', preview: 'Got it, appreciate the quick response.', time: '1h' },
];