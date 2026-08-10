import { PartnerEvent } from '../types/event.types';

export const MOCK_EVENTS: PartnerEvent[] = [
  { id: 'ev-1', title: 'PCS Orientation', date: 'Mar 15, 2025', time: '10:00 AM - 12:00 PM', location: 'Soldier Support Center', category: 'Orientation', description: 'New PCS orientation for incoming families', attendeeCount: 45, maxAttendees: 60, isPublished: true, createdAt: '2024-01-10' },
  { id: 'ev-2', title: 'Spouse Employment Workshop', date: 'Mar 20, 2025', time: '2:00 PM - 4:00 PM', location: 'ACS Building', category: 'Employment', description: 'Career workshop for military spouses', attendeeCount: 28, maxAttendees: 40, isPublished: true, createdAt: '2024-01-15' },
  { id: 'ev-3', title: 'Family Day BBQ', date: 'Apr 5, 2025', time: '11:00 AM - 3:00 PM', location: 'Main Parade Field', category: 'Community', description: 'Annual family day celebration with food and activities', attendeeCount: 0, maxAttendees: 200, isPublished: false, createdAt: '2024-02-01' },
];

export const EVENT_CATEGORIES = ['All', 'Orientation', 'Employment', 'Community', 'Education', 'Wellness'];