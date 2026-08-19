import { PartnerReport, ReportStats } from '../types/report.types';

export const REPORT_STATS: ReportStats = { pending: 8, resolved: 4, highPriority: 3 };
export const REPORT_FILTERS = ['All', 'Property', 'User', 'Resource', 'Other'];

export const MOCK_REPORTS: PartnerReport[] = [
  {
    id: '1',
    reporterName: 'Rodriguez Family',
    location: 'Fort Liberty',
    date: 'Jul 18, 2026',
    priority: 'High',
    status: 'Pending',
    type: 'Property',
    description:
      "Water damage in quarters B-14, hallway flooding after last night's storm. Carpet is saturated and the hallway is unusable. Requesting urgent maintenance assessment for the unit.",
    timeline: [
      { id: '1-1', title: 'Report submitted', actor: 'Rodriguez Family', timestamp: 'Jul 18, 2026 · 8:32 AM', dotColor: '#FF6467' },
      { id: '1-2', title: 'Report received by Base Partner', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 18, 2026 · 8:41 AM', dotColor: '#163B73' },
    ],
  },
  {
    id: '2',
    reporterName: 'Williams, Sarah',
    location: 'Fort Liberty',
    date: 'Jul 17, 2026',
    priority: 'Normal',
    status: 'Pending',
    type: 'Resource',
    description:
      'Incorrect operating hours listed for Liberty Inn on the app. Actual hours differ from what is shown, which is causing confusion for families trying to plan their visits.',
    timeline: [
      { id: '2-1', title: 'Report submitted', actor: 'Williams, Sarah', timestamp: 'Jul 17, 2026 · 10:14 AM', dotColor: '#FF6467' },
      { id: '2-2', title: 'Report received by Base Partner', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 17, 2026 · 10:17 AM', dotColor: '#163B73' },
    ],
  },
  {
    id: '3',
    reporterName: 'Davis, Michael',
    location: 'Fort Liberty',
    date: 'Jul 15, 2026',
    priority: 'Low',
    status: 'Resolved',
    type: 'User',
    description:
      'Duplicate account issue — accounts merged and resolved. The user confirmed access is restored and no further action is required.',
    timeline: [
      { id: '3-1', title: 'Report submitted', actor: 'Davis, Michael', timestamp: 'Jul 15, 2026 · 9:02 AM', dotColor: '#FF6467' },
      { id: '3-2', title: 'Report received by Base Partner', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 15, 2026 · 9:15 AM', dotColor: '#163B73' },
      { id: '3-3', title: 'Report resolved', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 15, 2026 · 2:05 PM', dotColor: '#22C55E' },
    ],
  },
  {
    id: '4',
    reporterName: 'Thompson, Lisa',
    location: 'Fort Liberty',
    date: 'Jul 12, 2026',
    priority: 'High',
    status: 'Pending',
    type: 'Property',
    description:
      'HVAC not functioning in quarters C-7. Indoor temperature has reached unsafe levels during the afternoon. Requesting immediate repair support for the unit.',
    timeline: [
      { id: '4-1', title: 'Report submitted', actor: 'Thompson, Lisa', timestamp: 'Jul 12, 2026 · 7:48 AM', dotColor: '#FF6467' },
      { id: '4-2', title: 'Report received by Base Partner', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 12, 2026 · 7:55 AM', dotColor: '#163B73' },
    ],
  },
  {
    id: '5',
    reporterName: 'Martinez, Juan',
    location: 'Fort Liberty',
    date: 'Jul 10, 2026',
    priority: 'Normal',
    status: 'Resolved',
    type: 'Other',
    description:
      'Parking violation near commissary — addressed by MP patrol. Vehicles were relocated and additional signage has been posted to prevent future violations.',
    timeline: [
      { id: '5-1', title: 'Report submitted', actor: 'Martinez, Juan', timestamp: 'Jul 10, 2026 · 1:20 PM', dotColor: '#FF6467' },
      { id: '5-2', title: 'Report received by Base Partner', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 10, 2026 · 1:26 PM', dotColor: '#163B73' },
      { id: '5-3', title: 'Report resolved', actor: 'SSgt Marcus Thompson', timestamp: 'Jul 10, 2026 · 4:45 PM', dotColor: '#22C55E' },
    ],
  },
];