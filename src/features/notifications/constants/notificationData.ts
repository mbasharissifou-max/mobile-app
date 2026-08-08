import { NotificationSectionData } from '../types/notification.types';

export const NOTIFICATION_SECTIONS: NotificationSectionData[] = [
  {
    title: 'Today',
    data: [
      { id: '1', icon: '💬', title: 'Your landlord replied', description: 'Sarah replied to your inquiry about the Lakewood unit.', time: '2m ago', isNew: true },
      { id: '2', icon: '✅', title: 'Property Verified', description: 'Stonegate Manor has been officially verified by HouseOps.', time: '1h ago', isNew: true },
      { id: '3', icon: '📋', title: 'PCS Checklist Reminder', description: 'You have 6 tasks remaining. Complete them before you move.', time: '3h ago', isNew: false },
      { id: '4', icon: '⚡', title: 'Utility Setup Available', description: 'CPS Energy is now available in your new ZIP code.', time: '5h ago', isNew: true },
      { id: '5', icon: '💼', title: 'New Spouse Job Posted', description: '3 new positions matching your profile in San Antonio.', time: '6h ago', isNew: false },
    ]
  },
  {
    title: 'Yesterday',
    data: [
      { id: '6', icon: '🏠', title: 'New Listing Alert', description: 'A new 4BR home near Fort Sam Houston matches your criteria.', time: 'Yesterday', isNew: false },
      { id: '7', icon: '🤖', title: 'AI Summary Ready', description: 'Your weekly relocation summary is ready to view.', time: 'Yesterday', isNew: false },
    ]
  },
  {
    title: 'Earlier',
    data: [
      { id: '8', icon: '💰', title: 'BAH Updated', description: 'Your BAH rate for San Antonio has been updated for 2024.', time: 'Mon', isNew: false },
      { id: '9', icon: '🏫', title: 'School Information', description: 'North East ISD enrollment period opens next month.', time: 'Sun', isNew: false },
    ]
  }
];