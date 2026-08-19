import type { PartnerEvent } from '../types/event.types';

export const MOCK_EVENTS: PartnerEvent[] = [
  {
    id: 'evt-1',
    title: 'Fort Liberty Family Day',
    type: 'Events',
    timeframe: 'Upcoming',
    status: 'Published',
    date: 'Aug 15, 2026',
    time: '10:00 AM – 4:00 PM',
    location: 'Yadkin Road Recreation Area',
    registeredCount: 342,
    confirmedCount: 267,
    pendingCount: 75,
    attendees: [
      { id: 'evt-1-a1', name: 'Rodriguez Family', status: 'Confirmed' },
      { id: 'evt-1-a2', name: 'Williams, Sarah', status: 'Confirmed' },
      { id: 'evt-1-a3', name: 'Davis, Michael', status: 'Pending' },
      { id: 'evt-1-a4', name: 'Thompson, Lisa', status: 'Confirmed' },
      { id: 'evt-1-a5', name: 'Martinez, Juan', status: 'Cancelled' },
    ],
  },
  {
    id: 'evt-2',
    title: 'PCS In-Processing Orientation',
    type: 'Events',
    timeframe: 'Upcoming',
    status: 'Published',
    date: 'Aug 20, 2026',
    time: '8:00 AM – 12:00 PM',
    location: 'Welcome Center, Bldg 4-2843',
    registeredCount: 86,
    confirmedCount: 61,
    pendingCount: 25,
    attendees: [
      { id: 'evt-2-a1', name: 'Anderson, Kyle', status: 'Confirmed' },
      { id: 'evt-2-a2', name: 'Brown, Jessica', status: 'Confirmed' },
      { id: 'evt-2-a3', name: 'Nguyen, David', status: 'Pending' },
    ],
  },
  {
    id: 'evt-3',
    title: 'Military Spouse Employment Workshop',
    type: 'Events',
    timeframe: 'Upcoming',
    status: 'Draft',
    date: 'Aug 22, 2026',
    time: '9:00 AM – 1:00 PM',
    location: 'Army Community Service Center',
    registeredCount: 54,
    confirmedCount: 39,
    pendingCount: 15,
    attendees: [
      { id: 'evt-3-a1', name: 'Clark, Amanda', status: 'Confirmed' },
      { id: 'evt-3-a2', name: 'Peterson, Emily', status: 'Pending' },
    ],
  },
];

// ── RESTORED for CreateEventScreen ──
// ⚠️ Match the exact export name from CreateEventScreen's import,
// and the values from the original file if you have them.
export const EVENT_CATEGORIES = [
  'All',
  'Community',
  'Family',
  'Training',
  'Employment',
  'Health & Wellness',
];